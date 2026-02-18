import { useAuth } from '../context/AuthContext';

export default function DashboardView({ onSetView }) {
    const { isAuthenticated, currentUser } = useAuth();

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Welcome {isAuthenticated ? currentUser?.name : 'Guest'}!
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                Your personalized roadmap to interview success starts here. Let's explore the platform.
            </p>

            {/* Hero Card */}
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                <div className="card" style={{
                    background: '#fff',
                    padding: '1.5rem',
                    border: '1px solid rgba(79, 70, 229, 0.2)',
                    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                        Mastering Placements with InterviewRise
                    </h2>
                    <p style={{ color: 'var(--gray-700)', marginBottom: '1rem', lineHeight: 1.6 }}>
                        InterviewRise is your all-in-one preparation platform, built around <strong>community and AI</strong>. We emphasize a structured approach to skill development for technical and non-technical rounds, ensuring you are fully ready for your target company.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid var(--gray-100)',
                    }}>
                        <FeatureCard
                            title="Structured Learning"
                            desc="Step-by-step modules for Aptitude, Coding, and Verbal Ability."
                            color="var(--primary)"
                        />
                        <FeatureCard
                            title="AI Mock Interviews"
                            desc="Practice under pressure and get instant, detailed feedback on performance."
                            color="var(--accent)"
                        />
                        <FeatureCard
                            title="Community Driven"
                            desc="Crowdsourced content, peer review, and decentralized moderation."
                            color="var(--secondary)"
                        />
                    </div>

                    <button
                        onClick={() => onSetView('progress')}
                        className="btn btn-accent"
                        style={{ marginTop: '1.5rem' }}
                    >
                        View My Learning Progress
                    </button>
                </div>
            </div>

            {/* Quick Access Cards */}
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem' }}>
                Quick Access
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                    { view: 'aptitude', label: 'Aptitude Training', icon: '🧮', color: 'var(--primary)', desc: 'Quantitative & Logical Reasoning' },
                    { view: 'coding', label: 'Coding Practice', icon: '💻', color: 'var(--accent)', desc: 'DSA & System Design' },
                    { view: 'verbal', label: 'Verbal Ability', icon: '✍️', color: 'var(--secondary)', desc: 'Grammar & Communication' },
                    { view: 'mock', label: 'Mock Interviews', icon: '🎤', color: 'var(--primary)', desc: 'AI-Powered Simulations' },
                ].map(item => (
                    <button
                        key={item.view}
                        onClick={() => onSetView(item.view)}
                        className="card"
                        style={{
                            background: '#fff',
                            padding: '1.25rem',
                            border: `1px solid ${item.color}22`,
                            textAlign: 'left',
                            cursor: 'pointer',
                            width: '100%',
                        }}
                    >
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.25rem' }}>{item.label}</h3>
                        <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{item.desc}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}

function FeatureCard({ title, desc, color }) {
    return (
        <div>
            <h3 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--gray-900)', marginBottom: '0.25rem' }}>{title}</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', lineHeight: 1.5 }}>{desc}</p>
        </div>
    );
}
