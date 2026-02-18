import { useAuth } from '../context/AuthContext';

const MOCK_TYPES = [
    {
        type: 'technical',
        label: 'Technical Mock',
        subtitle: 'DS/Algo & System Design',
        color: 'var(--accent)',
        bgColor: 'rgba(16,185,129,0.1)',
        borderColor: 'rgba(16,185,129,0.2)',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        ),
    },
    {
        type: 'behavioral',
        label: 'Behavioral Check',
        subtitle: 'STAR Method & Leadership',
        color: 'var(--primary)',
        bgColor: 'rgba(79,70,229,0.1)',
        borderColor: 'rgba(79,70,229,0.2)',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.828-1.58C16.387 15.352 17 16.368 17 18v2zM7 13a4 4 0 100-8 4 4 0 000 8zm-2 5a7 7 0 007 7h10a7 7 0 00-7-7H5z" />
            </svg>
        ),
    },
    {
        type: 'hr',
        label: 'HR Interview',
        subtitle: 'Culture Fit & Motivation',
        color: 'var(--secondary)',
        bgColor: 'rgba(249,115,22,0.1)',
        borderColor: 'rgba(249,115,22,0.2)',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
];

export default function MockView({ onStartMock }) {
    const { isAuthenticated } = useAuth();

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '1rem' }}>
                Practice & Mock Interviews
            </h1>
            <div className="card" style={{ background: '#fff', padding: '1.5rem', border: '1px solid var(--gray-100)' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem' }}>
                    Select Interview Round
                </h2>
                <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                    Choose the type of mock interview you want to practice. You will receive multimodal AI feedback on your content, visual cues, and simulated vocal delivery.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    {MOCK_TYPES.map(({ type, label, subtitle, color, bgColor, borderColor, icon }) => (
                        <button
                            key={type}
                            onClick={() => onStartMock(type)}
                            style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                padding: '1.5rem', background: bgColor, borderRadius: 'var(--radius-lg)',
                                border: `1px solid ${borderColor}`, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.07)',
                                cursor: 'pointer', transition: 'all 0.2s ease', color,
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = bgColor.replace('0.1', '0.2'); e.currentTarget.style.transform = 'translateY(-2px)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = bgColor; e.currentTarget.style.transform = 'translateY(0)'; }}
                        >
                            {icon}
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginTop: '0.5rem' }}>{label}</h3>
                            <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginTop: '0.25rem' }}>{subtitle}</p>
                        </button>
                    ))}
                </div>

                {!isAuthenticated && (
                    <p style={{ marginTop: '1rem', color: 'var(--secondary)', fontSize: '0.875rem', fontWeight: 500 }}>
                        ⚠️ Please log in to start a mock interview session.
                    </p>
                )}
            </div>
        </div>
    );
}
