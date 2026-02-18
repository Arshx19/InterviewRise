import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { aptitudeQuestions, APTITUDE_SYSTEM_PROMPT } from '../data/constants';
import { callGeminiApi } from '../utils/geminiApi';
import ModuleCards from '../components/ModuleCards';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AptitudeView({ alertBox }) {
    const { isAuthenticated } = useAuth();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answer, setAnswer] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const currentQ = aptitudeQuestions[currentIndex];

    const handleSubmit = async () => {
        if (!isAuthenticated) {
            alertBox("Authentication Required", "Please log in to submit your quiz answer.");
            return;
        }
        if (!answer.trim()) {
            setFeedback({ type: 'error', text: 'Please enter your step-by-step solution to receive AI feedback.' });
            return;
        }

        setIsLoading(true);
        setFeedback(null);

        const fullPrompt = `Problem: ${currentQ.question} Candidate's Submitted Answer (steps/final answer): "${answer}"`;
        const aiResponse = await callGeminiApi(fullPrompt, APTITUDE_SYSTEM_PROMPT);

        setIsLoading(false);

        if (aiResponse && !aiResponse.startsWith("Error")) {
            setFeedback({ type: 'success', text: aiResponse });

            if (currentIndex < aptitudeQuestions.length - 1) {
                alertBox("Aptitude Feedback Ready", "Feedback analyzed! Preparing the next question.");
                setTimeout(() => {
                    setCurrentIndex(prev => prev + 1);
                    setAnswer('');
                    setFeedback(null);
                }, 1500);
            } else {
                alertBox("Aptitude Quiz Complete", "You have finished all live quiz questions for this session. Your progress is recorded.");
                setTimeout(() => {
                    setCurrentIndex(0);
                    setAnswer('');
                    setFeedback(null);
                }, 1500);
            }
        } else {
            setFeedback({ type: 'error', text: aiResponse });
            alertBox("Error", "Failed to communicate with the AI model. Please try again.");
        }
    };

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Aptitude Training: AI-Assisted Quizzes
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                Sharpen your quantitative and logical reasoning skills. Submit your solution steps below for instant AI evaluation.{' '}
                <strong>Question {currentIndex + 1} of {aptitudeQuestions.length}</strong>
            </p>

            {/* Live Quiz Panel */}
            <div className="card" style={{
                background: '#fff',
                padding: '1.25rem',
                border: '1px solid rgba(79,70,229,0.2)',
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                marginBottom: '2rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>
                        Live Quiz: {currentQ.topic}
                    </h2>
                    <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-200)' }}>
                        <p style={{ fontSize: '1.125rem', color: 'var(--gray-800)', fontWeight: 500 }}>{currentQ.question}</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', fontStyle: 'italic', marginTop: '0.5rem' }}>
                            Hint: {currentQ.hint}
                        </p>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)' }}>
                        Your Step-by-Step Solution:
                    </h3>
                    <textarea
                        id="aptitude-answer"
                        className="input textarea"
                        rows={5}
                        placeholder="Show your calculation and final answer here..."
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        style={{ resize: 'none' }}
                    />
                    <button
                        onClick={handleSubmit}
                        className="btn btn-accent"
                        disabled={isLoading}
                    >
                        {isLoading ? <><LoadingSpinner /> Evaluating...</> : 'Submit Answer for AI Check'}
                    </button>
                </div>

                {/* Feedback Panel */}
                <div id="aptitude-feedback" style={{ background: 'var(--gray-100)', padding: '1rem', borderRadius: 'var(--radius-lg)', minHeight: '200px' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: '0.75rem' }}>
                        AI Tutor Feedback (Gemini)
                    </h3>
                    {isLoading ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 600 }}>
                            <LoadingSpinner />
                            <span>Evaluating solution with AI Tutor...</span>
                        </div>
                    ) : feedback ? (
                        <div>
                            {feedback.type === 'success' ? (
                                <>
                                    <h4 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                                        AI Tutor Feedback:
                                    </h4>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--gray-700)', lineHeight: 1.6 }}>
                                        {feedback.text}
                                    </div>
                                </>
                            ) : (
                                <span style={{ color: '#ef4444', fontWeight: 600 }}>{feedback.text}</span>
                            )}
                        </div>
                    ) : (
                        <div style={{ color: 'var(--gray-500)', fontStyle: 'italic', fontSize: '0.875rem' }}>
                            Submit your solution steps to see detailed analysis and the correct approach here.
                        </div>
                    )}
                </div>
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginTop: '2rem', marginBottom: '1rem', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem' }}>
                Additional Learning Modules
            </h2>
            <ModuleCards moduleKey="aptitude" />
        </div>
    );
}
