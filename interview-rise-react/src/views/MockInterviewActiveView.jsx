import { useState, useEffect, useRef, useCallback } from 'react';
import {
    getMockQuestionSet,
    INTERVIEW_SYSTEM_PROMPT,
    BEHAVIORAL_SYSTEM_PROMPT,
    HR_SYSTEM_PROMPT,
    VOLUME_THRESHOLD,
} from '../data/constants';
import { callGeminiApi } from '../utils/geminiApi';
import LoadingSpinner from '../components/LoadingSpinner';

const TYPE_COLORS = {
    technical: 'var(--accent)',
    behavioral: 'var(--primary)',
    hr: 'var(--secondary)',
};

export default function MockInterviewActiveView({
    mockType,
    currentQuestionIndex,
    onSubmitResponse,
    onEndInterview,
    alertBox,
}) {
    const questionSet = getMockQuestionSet(mockType);
    const currentQ = questionSet[currentQuestionIndex];
    const [response, setResponse] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [timeLeft, setTimeLeft] = useState(currentQ?.duration || 300);
    const [webcamStatus, setWebcamStatus] = useState('Initializing Webcam...');
    const [pitchStatus, setPitchStatus] = useState('Volume Status: Idle');
    const [volumePct, setVolumePct] = useState(0);
    const [meterColor, setMeterColor] = useState('var(--accent)');

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const videoStreamRef = useRef(null);
    const audioContextRef = useRef(null);
    const analyserRef = useRef(null);
    const dataArrayRef = useRef(null);
    const timerRef = useRef(null);
    const animFrameRef = useRef(null);

    // Timer
    useEffect(() => {
        setTimeLeft(currentQ?.duration || 300);
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    alertBox("Time's Up!", "Your time for the current question has ended. Please submit your partial answer or proceed to the next step.");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [currentQuestionIndex]);

    // Webcam
    const drawVolumeMeter = useCallback(() => {
        if (!analyserRef.current || analyserRef.current.context.state === 'closed') return;
        animFrameRef.current = requestAnimationFrame(drawVolumeMeter);
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);

        let sum = 0;
        for (let i = 0; i < dataArrayRef.current.length; i++) {
            sum += dataArrayRef.current[i] * dataArrayRef.current[i];
        }
        const rms = Math.sqrt(sum / dataArrayRef.current.length);
        const pct = Math.min(100, Math.floor((rms / 255) * 100 * 1.5));
        setVolumePct(pct);

        if (rms > VOLUME_THRESHOLD) {
            setMeterColor('#ef4444');
            setPitchStatus('Volume Status: TOO HIGH! (Pitch Check)');
        } else if (rms > VOLUME_THRESHOLD * 0.7) {
            setMeterColor('var(--accent)');
            setPitchStatus('Volume Status: Ideal Range');
        } else {
            setMeterColor('var(--accent)');
            setPitchStatus('Volume Status: Talking (Keep it steady)');
        }
    }, []);

    useEffect(() => {
        const startWebcam = async () => {
            if (videoStreamRef.current) {
                if (videoRef.current) videoRef.current.srcObject = videoStreamRef.current;
                if (analyserRef.current) drawVolumeMeter();
                return;
            }
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                videoStreamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play().catch(() => { });
                }
                setWebcamStatus('Webcam Active (Snapshot will be taken on submission)');

                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                if (ctx.state === 'suspended') await ctx.resume();
                audioContextRef.current = ctx;
                const analyser = ctx.createAnalyser();
                analyser.fftSize = 256;
                analyserRef.current = analyser;
                dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);
                const src = ctx.createMediaStreamSource(stream);
                src.connect(analyser);
                drawVolumeMeter();
                setPitchStatus('Volume Status: Ready to analyze');
            } catch (err) {
                console.error(err);
                setWebcamStatus('Webcam/Mic Failed. Visual/Vocal analysis unavailable.');
                setPitchStatus('Volume Status: Microphone Access Denied');
            }
        };

        const timer = setTimeout(startWebcam, 50);
        return () => clearTimeout(timer);
    }, [currentQuestionIndex, drawVolumeMeter]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            clearInterval(timerRef.current);
            cancelAnimationFrame(animFrameRef.current);
            if (videoStreamRef.current) {
                videoStreamRef.current.getTracks().forEach(t => t.stop());
                videoStreamRef.current = null;
            }
            if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
                audioContextRef.current.close().catch(() => { });
                audioContextRef.current = null;
            }
        };
    }, []);

    const captureFrame = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !videoStreamRef.current || !canvas) return "Placeholder: No webcam.";
        const ctx = canvas.getContext('2d');
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 240;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/png').split(',')[1];
    };

    const handleSubmit = async () => {
        if (response.length < 50) {
            setFeedback({ type: 'error', text: 'Your response is too short. Please elaborate to receive meaningful feedback.' });
            return;
        }

        clearInterval(timerRef.current);
        setIsSubmitting(true);
        setFeedback({ type: 'loading' });

        const base64Image = captureFrame();
        let imagePart = null;
        if (base64Image && !base64Image.startsWith("Placeholder")) {
            imagePart = { inlineData: { mimeType: "image/png", data: base64Image } };
        }

        let systemPrompt = mockType === 'technical'
            ? INTERVIEW_SYSTEM_PROMPT
            : mockType === 'behavioral'
                ? BEHAVIORAL_SYSTEM_PROMPT
                : HR_SYSTEM_PROMPT;

        if (!imagePart) {
            systemPrompt = systemPrompt.replace("VISUAL CUES", "VISUAL CUES (Image Unavailable: Provide generic posture/eye-contact advice)");
        }

        const fullPrompt = `The interview question (Round: ${mockType}) was: "${currentQ.prompt}"\nCandidate's Answer: "${response}"`;
        const aiResponse = await callGeminiApi(fullPrompt, systemPrompt, imagePart);

        setIsSubmitting(false);

        if (aiResponse && !aiResponse.startsWith("Error")) {
            setFeedback({ type: 'success', text: aiResponse });
            onSubmitResponse({
                question: currentQ.prompt,
                response,
                feedback: aiResponse,
                topic: currentQ.topic,
                type: mockType,
            });
        } else {
            setFeedback({ type: 'error', text: aiResponse });
            alertBox("Error", "Failed to communicate with the AI model. Please try again.");
        }
    };

    if (!currentQ) {
        return <h1 style={{ color: '#ef4444' }}>Error: No active question found. Please return to the Mock Interviews tab.</h1>;
    }

    const typeColor = TYPE_COLORS[mockType] || 'var(--primary)';
    const mockTypeTitle = mockType.charAt(0).toUpperCase() + mockType.slice(1);
    const isLastQuestion = currentQuestionIndex === questionSet.length - 1;
    const buttonText = isLastQuestion ? 'Submit Final Response & Complete Mock' : 'Submit Response & Next Question';
    const minutes = Math.floor(timeLeft / 60);
    const seconds = String(timeLeft % 60).padStart(2, '0');

    return (
        <div style={{ background: '#fff', padding: '2rem', borderRadius: 'var(--radius-xl)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', minHeight: 'calc(100vh - 180px)' }}>
            <canvas ref={canvasRef} style={{ display: 'none' }} />

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--gray-200)', paddingBottom: '1rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: typeColor }}>
                    {mockTypeTitle} Mock Simulation
                </h1>
                <button onClick={onEndInterview} className="btn btn-gray">End Interview</button>
            </div>

            {/* Main Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                {/* Question + Response Panel */}
                <div style={{ background: 'var(--gray-50)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-200)', display: 'flex', flexDirection: 'column', gridColumn: 'span 2' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: '0.75rem' }}>
                        Question {currentQuestionIndex + 1} of {questionSet.length}: ({currentQ.topic})
                    </h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--gray-700)', fontWeight: 600, marginBottom: '1rem', lineHeight: 1.6 }}>
                        {currentQ.prompt}
                    </p>

                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: '0.5rem', marginTop: 'auto' }}>
                        Your Response (Type Here):
                    </h2>
                    <textarea
                        id="mock-response-editor"
                        className="input textarea"
                        rows={7}
                        placeholder="Type your detailed answer here..."
                        value={response}
                        onChange={(e) => setResponse(e.target.value)}
                        style={{ resize: 'none' }}
                    />

                    <button
                        onClick={handleSubmit}
                        className="btn btn-accent btn-full"
                        style={{ marginTop: '0.75rem' }}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? <><LoadingSpinner /> Analyzing...</> : `${buttonText} (Captures Snapshot)`}
                    </button>
                </div>

                {/* Right Panel: Webcam + Timer + Feedback */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Webcam Panel */}
                    <div style={{ background: 'var(--gray-900)', padding: '0.75rem', borderRadius: 'var(--radius-xl)', textAlign: 'center', border: '1px solid rgba(79,70,229,0.5)' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                            Vocal & Non-Verbal Cues
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                            {/* Volume Meter */}
                            <div className="volume-meter-container">
                                <div className="volume-threshold-line" />
                                <div className="volume-meter-bar" style={{ height: `${volumePct}%`, background: meterColor }} />
                            </div>
                            {/* Video */}
                            <video
                                id="webcam-video"
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                style={{ width: '90%', maxHeight: '160px', borderRadius: 'var(--radius-lg)', background: '#000', flexGrow: 1 }}
                            />
                        </div>
                        <p id="webcam-status" style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: 500, marginTop: '0.25rem' }}>
                            {webcamStatus}
                        </p>
                        <p id="pitch-status" style={{ fontSize: '0.75rem', color: 'var(--gray-400)', fontWeight: 500 }}>
                            {pitchStatus}
                        </p>
                    </div>

                    {/* Timer */}
                    <div style={{ background: 'rgba(79,70,229,0.08)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                        <div id="mock-timer" style={{ fontSize: '2.5rem', fontWeight: 800, color: timeLeft < 30 ? '#ef4444' : 'var(--primary)', marginBottom: '0.25rem' }}>
                            {timeLeft === 0 ? 'Time Up!' : `${minutes}:${seconds}`}
                        </div>
                        <p style={{ color: 'var(--gray-600)', fontWeight: 500, fontSize: '0.875rem' }}>Time Remaining for Response</p>
                    </div>

                    {/* AI Feedback */}
                    <div style={{ background: 'var(--gray-100)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', flexGrow: 1 }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: '0.75rem' }}>
                            AI Instant Assessment (Gemini)
                        </h3>
                        <div id="ai-feedback">
                            {!feedback && (
                                <span style={{ color: 'var(--gray-500)', fontStyle: 'italic', fontSize: '0.875rem' }}>
                                    Feedback appears here after you submit your response.
                                </span>
                            )}
                            {feedback?.type === 'loading' && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 600 }}>
                                    <LoadingSpinner />
                                    <span>Analyzing {mockType} response...</span>
                                </div>
                            )}
                            {feedback?.type === 'success' && (
                                <div style={{ fontSize: '0.875rem', color: 'var(--gray-700)', lineHeight: 1.6 }}>{feedback.text}</div>
                            )}
                            {feedback?.type === 'error' && (
                                <span style={{ color: '#ef4444', fontWeight: 600 }}>
                                    {feedback.text.startsWith('Your response') ? (
                                        <><strong>Incomplete Answer:</strong> {feedback.text}</>
                                    ) : (
                                        <><strong>AI Error:</strong> {feedback.text}</>
                                    )}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
