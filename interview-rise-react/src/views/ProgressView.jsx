import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ProgressView({ onSetView }) {
    const { isAuthenticated } = useAuth();
    const progress = useMemo(() => Math.min(85, Math.floor(Math.random() * 80) + 10), []);

    if (!isAuthenticated) {
        return (
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: '#ef4444' }}>
                Access Denied: Please log in to view your progress.
            </h1>
        );
    }

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                My Learning Progress & Achievements
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                This dashboard tracks your module completion, quiz performance, and gamification achievements.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {/* Progress Card */}
                <div className="card" style={{
                    background: '#fff',
                    padding: '1.25rem',
                    border: '1px solid rgba(79,70,229,0.2)',
                    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                    gridColumn: 'span 2',
                }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                        Preparation Roadmap & Completion
                    </h2>
                    <p style={{ color: 'var(--gray-700)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        Overall Completion Status:
                    </p>
                    <div className="progress-bar-track" style={{ marginBottom: '0.75rem' }}>
                        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                        <span>0%</span>
                        <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{progress}% Complete</span>
                        <span>100%</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                        {[
                            'Complete Aptitude Modules',
                            'Master 100 Coding Challenges',
                            'Schedule 3 Mock Interviews',
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', color: 'var(--gray-700)' }}>
                                <span style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: 'var(--primary)', marginRight: '0.75rem', flexShrink: 0 }} />
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Gamification Card */}
                <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
                        Gamification & Motivation
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <StatRow label="Quiz Streak:" value="7 Days 🔥" valueColor="var(--secondary)" />
                        <StatRow label="Badges Earned:" value="3 🏆" valueColor="var(--accent)" />
                        <StatRow label="Points Earned:" value="1,240 ⭐" valueColor="var(--primary)" />
                    </div>
                    <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--gray-100)', marginTop: '0.75rem' }}>
                        <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>
                            Check the Leaderboard to see where you rank!
                        </p>
                        <button
                            className="btn btn-full"
                            style={{
                                background: 'rgba(79,70,229,0.1)', color: 'var(--primary)',
                                border: 'none', fontSize: '0.875rem', padding: '0.5rem',
                            }}
                            onClick={() => onSetView('community')}
                        >
                            View Leaderboard
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem' }}>
                Performance Stats
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
                {[
                    { label: 'Quizzes Done', value: '15', color: 'var(--primary)' },
                    { label: 'Mock Avg Score', value: '82%', color: 'var(--accent)' },
                    { label: 'Community Rank', value: 'Top 10%', color: 'var(--secondary)' },
                    { label: 'Coding Problems', value: '24', color: 'var(--primary)' },
                ].map((stat, i) => (
                    <div key={i} className="card" style={{ background: '#fff', padding: '1.25rem', textAlign: 'center', border: '1px solid var(--gray-100)' }}>
                        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: stat.color }}>{stat.value}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '0.25rem' }}>{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function StatRow({ label, value, valueColor }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--gray-700)', fontWeight: 500, fontSize: '0.875rem' }}>{label}</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, color: valueColor }}>{value}</span>
        </div>
    );
}
