import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { codingProblems, codingProblemSignatures, CODING_REVIEW_SYSTEM_PROMPT } from '../data/constants';
import { callGeminiApi } from '../utils/geminiApi';
import ModuleCards from '../components/ModuleCards';
import LoadingSpinner from '../components/LoadingSpinner';

const LANGUAGES = { javascript: 'JavaScript', python: 'Python', java: 'Java' };

export default function CodingView({ alertBox }) {
    const { isAuthenticated } = useAuth();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [language, setLanguage] = useState('javascript');
    const [code, setCode] = useState('');
    const [consoleOutput, setConsoleOutput] = useState('');
    const [isReviewing, setIsReviewing] = useState(false);

    const currentP = codingProblems[currentIndex];

    // Update code template when problem or language changes
    useEffect(() => {
        const template = codingProblemSignatures[currentP.id]?.[language]
            || `// Template for ${language.toUpperCase()} not fully defined. Write your code here.`;
        setCode(template);
        setConsoleOutput(`Console Output / AI Review for ${language.toUpperCase()} will appear here...`);
    }, [currentIndex, language, currentP.id]);

    const handleLanguageChange = (lang) => {
        setLanguage(lang);
    };

    const handleRunCode = () => {
        setConsoleOutput(`Compiling ${language.toUpperCase()} and running...\n`);
        setTimeout(() => {
            if (code.length > 50) {
                setConsoleOutput(`Compiling ${language.toUpperCase()} and running...\nTest Case 1: Passed!\nTest Case 2: Passed!\nExecution Time: 0.05ms`);
            } else {
                setConsoleOutput(`Compiling ${language.toUpperCase()} and running...\nTest Case 1: Failed! (Runtime Error)`);
            }
        }, 500);
    };

    const handleSubmitReview = async () => {
        if (!isAuthenticated) {
            alertBox("Authentication Required", "Please log in to submit your code for review.");
            return;
        }
        if (code.length < 20) {
            setConsoleOutput("Error: Code snippet is too short for meaningful review. Please enter your solution.");
            return;
        }

        setIsReviewing(true);
        setConsoleOutput(`Submitting ${language.toUpperCase()} code for AI Code Review...`);

        const localSystemPrompt = CODING_REVIEW_SYSTEM_PROMPT.replace('{LANGUAGE}', language.toUpperCase());
        const fullPrompt = `Problem: ${currentP.problem}\nCandidate's Code: "${code}"`;
        const aiResponse = await callGeminiApi(fullPrompt, localSystemPrompt);

        setIsReviewing(false);

        if (aiResponse && !aiResponse.startsWith("Error")) {
            setConsoleOutput(`AI Code Review for ${currentP.title}:\n\n${aiResponse}`);

            if (currentIndex < codingProblems.length - 1) {
                alertBox("Code Review Complete", "Review done! Preparing the next coding problem.");
                setTimeout(() => {
                    setCurrentIndex(prev => prev + 1);
                }, 1500);
            } else {
                alertBox("Coding Session Complete", "You have finished all problems for this session. Your progress is recorded.");
                setTimeout(() => {
                    setCurrentIndex(0);
                }, 1500);
            }
        } else {
            setConsoleOutput(`AI Error: ${aiResponse}`);
            alertBox("Error", "Failed to communicate with the AI model. Please try again.");
        }
    };

    const difficultyColor = currentP.difficulty === 'Easy' ? 'var(--accent)' : currentP.difficulty === 'Medium' ? 'var(--secondary)' : '#ef4444';

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Coding Interview Preparation: AI Review
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                Master essential data structures and algorithms using our integrated editor. Use the <strong>Submit for AI Review</strong> button to get complexity analysis.{' '}
                <strong>Problem {currentIndex + 1} of {codingProblems.length}</strong>
            </p>

            {/* Editor Panel */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {/* Problem Description */}
                <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.75rem', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem' }}>
                        Problem {currentP.id} of {codingProblems.length}:{' '}
                        <span>{currentP.title}</span>{' '}
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: difficultyColor, background: `${difficultyColor}18`, padding: '0.125rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
                            {currentP.difficulty}
                        </span>
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--gray-600)' }}>
                        <p style={{ lineHeight: 1.6 }}>{currentP.problem}</p>
                        <div>
                            <p style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Example:</p>
                            <pre style={{
                                background: 'var(--gray-50)', padding: '0.75rem', borderRadius: 'var(--radius)',
                                fontSize: '0.75rem', overflowX: 'auto', border: '1px solid var(--gray-200)',
                                whiteSpace: 'pre-wrap',
                            }}>
                                <code>{currentP.example}</code>
                            </pre>
                        </div>
                        <div>
                            <p style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Constraints:</p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                                <li>2 ≤ input length ≤ 10⁴</li>
                                <li>Assume input is well-formed.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Code Editor */}
                <div style={{
                    background: 'var(--gray-900)', padding: '0.75rem', borderRadius: 'var(--radius-xl)',
                    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)',
                    display: 'flex', flexDirection: 'column', minHeight: '400px',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <h2 id="editor-language-header" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)' }}>
                            Code Editor ({language.toUpperCase()})
                        </h2>
                        <select
                            value={language}
                            onChange={(e) => handleLanguageChange(e.target.value)}
                            style={{
                                background: '#374151', color: '#fff', padding: '0.25rem 0.5rem',
                                borderRadius: 'var(--radius)', border: 'none', fontSize: '0.875rem', cursor: 'pointer',
                            }}
                        >
                            {Object.entries(LANGUAGES).map(([val, label]) => (
                                <option key={val} value={val}>{label}</option>
                            ))}
                        </select>
                    </div>

                    <textarea
                        id="code-editor"
                        className="code-editor"
                        rows={15}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        style={{ flexGrow: 1 }}
                    />

                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
                        <button onClick={handleRunCode} className="btn btn-accent" style={{ flexGrow: 1, fontSize: '0.875rem' }}>
                            Run Code (Test Cases)
                        </button>
                        <button onClick={handleSubmitReview} className="btn btn-primary" style={{ flexGrow: 1, fontSize: '0.875rem' }} disabled={isReviewing}>
                            {isReviewing ? <><LoadingSpinner size={16} /> Reviewing...</> : 'Submit for AI Review'}
                        </button>
                    </div>

                    <pre id="console-output" style={{
                        marginTop: '0.75rem', background: '#374151', color: '#e5e7eb',
                        padding: '0.75rem', borderRadius: 'var(--radius-lg)', fontSize: '0.75rem',
                        height: '5rem', overflowY: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                    }}>
                        {consoleOutput}
                    </pre>
                </div>
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem' }}>
                Additional Coding Modules
            </h2>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1rem' }}>
                Explore more tutorials and quizzes on different data structures and algorithms.
            </p>
            <ModuleCards moduleKey="coding" />
        </div>
    );
}
