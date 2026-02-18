const TYPE_COLORS = {
    technical: 'var(--accent)',
    behavioral: 'var(--primary)',
    hr: 'var(--secondary)',
};

export default function MockSummaryView({ mockResponses, onBack }) {
    if (!mockResponses || mockResponses.length === 0) {
        return (
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: '#ef4444' }}>
                Mock Summary Not Available. Please complete a mock interview first.
            </h1>
        );
    }

    const score = Math.floor(Math.random() * 20) + 70;
    const mockType = mockResponses[0]?.type || 'general';
    const mockTypeTitle = mockType.charAt(0).toUpperCase() + mockType.slice(1);

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Mock Interview Summary: {mockTypeTitle} Round
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
                Review your performance across all {mockResponses.length} questions.{' '}
                <strong>Overall Simulated Score: {score}/100</strong>
            </p>

            {/* Score Banner */}
            <div style={{
                background: `linear-gradient(135deg, var(--primary), var(--accent))`,
                borderRadius: 'var(--radius-xl)', padding: '1.5rem', marginBottom: '2rem',
                color: '#fff', textAlign: 'center',
            }}>
                <div style={{ fontSize: '3rem', fontWeight: 800 }}>{score}/100</div>
                <div style={{ fontSize: '1rem', opacity: 0.9 }}>Overall Simulated Score</div>
                <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', opacity: 0.8 }}>
                    {score >= 80 ? '🎉 Excellent performance!' : score >= 65 ? '👍 Good effort, keep practicing!' : '📚 More practice needed.'}
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {mockResponses.map((res, index) => {
                    const typeColor = TYPE_COLORS[res.type] || 'var(--primary)';
                    const typeLabel = res.type.charAt(0).toUpperCase() + res.type.slice(1);
                    return (
                        <div key={index} className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-200)' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: typeColor, marginBottom: '0.5rem' }}>
                                {typeLabel} Question {index + 1}: {res.topic}
                            </h3>
                            <p style={{ color: 'var(--gray-700)', fontWeight: 500, marginBottom: '0.75rem', lineHeight: 1.5 }}>
                                {res.question}
                            </p>
                            <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-100)' }}>
                                <h4 style={{ fontWeight: 700, color: 'var(--gray-800)', marginBottom: '0.5rem' }}>Your Answer (Snippet):</h4>
                                <p style={{ color: 'var(--gray-600)', fontStyle: 'italic', fontSize: '0.875rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--gray-200)' }}>
                                    {res.response.substring(0, 200)}...
                                </p>
                                <h4 style={{ fontWeight: 700, color: 'var(--gray-800)', marginBottom: '0.5rem' }}>AI Feedback (Multimodal):</h4>
                                <div style={{ fontSize: '0.875rem', color: 'var(--gray-700)', lineHeight: 1.6 }}>
                                    {res.feedback}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <button
                onClick={onBack}
                className="btn btn-primary"
                style={{ marginTop: '2rem' }}
            >
                Back to Mock Interviews
            </button>
        </div>
    );
}
