import { useAuth } from '../context/AuthContext';

export default function ProfileView({ onSetView }) {
    const { isAuthenticated, currentUser } = useAuth();

    if (!isAuthenticated) {
        return (
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: '#ef4444' }}>
                Access Denied: Please log in to view your profile.
            </h1>
        );
    }

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                My Profile Summary
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                View your personal achievements, activity logs, and system settings.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                {/* Account Details */}
                <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid rgba(79,70,229,0.2)', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                        Account Details
                    </h2>
                    {/* Avatar */}
                    <div style={{
                        width: '4rem', height: '4rem', borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem',
                    }}>
                        {currentUser?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                        <p style={{ color: 'var(--gray-700)' }}><strong>Name:</strong> {currentUser?.name}</p>
                        <p style={{ color: 'var(--gray-700)' }}><strong>Email:</strong> {currentUser?.email}</p>
                        <p style={{ color: 'var(--gray-700)' }}>
                            <strong>Member Since:</strong>{' '}
                            {currentUser?.date ? new Date(currentUser.date).toLocaleDateString() : 'N/A'}
                        </p>
                    </div>
                </div>

                {/* Activity Snapshot */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', gridColumn: 'span 2' }}>
                    <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
                            Activity Snapshot
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {[
                                { label: 'Quizzes Completed:', value: '15' },
                                { label: 'Mock Scores Avg:', value: '82%' },
                                { label: 'Community Rank:', value: 'Top 10%' },
                            ].map((item, i) => (
                                <p key={i} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gray-700)', fontSize: '0.875rem' }}>
                                    <span>{item.label}</span>
                                    <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{item.value}</span>
                                </p>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                                Resume Builder
                            </h3>
                            <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                                Create, edit, and download your interview-ready resume.
                            </p>
                            <button
                                onClick={() => onSetView('resume')}
                                className="btn btn-primary btn-full btn-sm"
                            >
                                Go to Resume Builder
                            </button>
                        </div>
                        <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                                Bookmarking & Notes
                            </h3>
                            <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                                Review all your saved content and personalized notes.
                            </p>
                            <button className="btn btn-secondary btn-full btn-sm">
                                View Bookmarks
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
