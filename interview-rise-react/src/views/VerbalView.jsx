import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { VERBAL_REVIEW_SYSTEM_PROMPT } from '../data/constants';
import { callGeminiApi } from '../utils/geminiApi';
import ModuleCards from '../components/ModuleCards';
import LoadingSpinner from '../components/LoadingSpinner';

export default function VerbalView({ alertBox }) {
    const { isAuthenticated } = useAuth();
    const [essay, setEssay] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;

    const handleSubmit = async () => {
        if (!isAuthenticated) {
            alertBox("Authentication Required", "Please log in to submit your essay for review.");
            return;
        }
        if (wordCount < 50) {
            alertBox("Cannot Review", `Please write at least 50 words to receive meaningful AI feedback. Current count: ${wordCount}`);
            return;
        }

        setIsLoading(true);
        setFeedback(null);

        const fullPrompt = `Essay Draft: "${essay}"`;
        const aiResponse = await callGeminiApi(fullPrompt, VERBAL_REVIEW_SYSTEM_PROMPT);

        setIsLoading(false);

        if (aiResponse && !aiResponse.startsWith("Error")) {
            setFeedback({ type: 'success', text: aiResponse });
            alertBox("Verbal Review Complete", "The AI Editor has provided feedback on your essay. Check the review panel!");
        } else {
            setFeedback({ type: 'error', text: aiResponse });
        }
    };

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Verbal Ability & Communication: AI Editor
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                Improve your grammar, vocabulary, and reading comprehension—critical for communication rounds. Use the AI Editor below.
            </p>

            {/* Writing Practice Section */}
            <div id="verbal-review-area" className="card" style={{
                background: '#fff', padding: '1.25rem',
                border: '1px solid rgba(79,70,229,0.2)',
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                marginBottom: '2rem',
            }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                    Essay Writing Practice: "Future of AI in Education"
                </h2>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                    Write a short essay (min 50 words) on the topic above. Focus on clear arguments, strong vocabulary, and impeccable grammar.
                </p>

                <textarea
                    id="essay-editor"
                    className="input textarea"
                    rows={8}
                    placeholder="Start typing your essay here..."
                    value={essay}
                    onChange={(e) => setEssay(e.target.value)}
                    style={{ resize: 'none', marginBottom: '0.75rem' }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <span id="word-count" style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                        Word Count: <strong style={{ color: wordCount >= 50 ? 'var(--accent)' : 'var(--secondary)' }}>{wordCount}</strong>
                        {wordCount < 50 && <span style={{ color: 'var(--gray-400)', marginLeft: '0.25rem' }}>(min 50 required)</span>}
                    </span>
                    <button
                        onClick={handleSubmit}
                        className="btn btn-accent"
                        disabled={isLoading}
                    >
                        {isLoading ? <><LoadingSpinner /> Analyzing...</> : 'Get AI Review'}
                    </button>
                </div>

                {/* Feedback Display */}
                {feedback && (
                    <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--gray-200)' }}>
                        {feedback.type === 'success' ? (
                            <>
                                <h4 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                                    AI Review:
                                </h4>
                                <div style={{ fontSize: '0.875rem', color: 'var(--gray-700)', lineHeight: 1.6 }}>
                                    {feedback.text}
                                </div>
                            </>
                        ) : (
                            <span style={{ color: '#ef4444', fontWeight: 600 }}>AI Error: {feedback.text}</span>
                        )}
                    </div>
                )}
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem' }}>
                Additional Learning Modules
            </h2>
            <ModuleCards moduleKey="verbal" />
        </div>
    );
}
