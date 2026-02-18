export default function CommunityView() {
    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Community & Feedback
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                Crowdsourced content quality and peer review are core to InterviewRise. This is where you contribute and grow together.
            </p>

            <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
                    Decentralized Content Moderation
                </h2>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    InterviewRise operates without a dedicated admin portal. Content quality is maintained through:
                </p>
                <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--gray-600)', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <li><strong>Automated AI Filters:</strong> Flagging inappropriate language or spam (simulated).</li>
                    <li><strong>Community Voting:</strong> Users upvote/downvote questions, solutions, and peer reviews. Top-rated content is highlighted and automatically verified.</li>
                    <li><strong>Reporting System:</strong> Users report violations, leading to temporary review and community-driven consensus for removal.</li>
                </ul>
                <p style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 500, fontSize: '0.875rem' }}>
                    Top-rated contributions earn special badges and visibility on the leaderboard!
                </p>
            </div>

            {/* Leaderboard Placeholder */}
            <div className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem' }}>
                    Community Leaderboard 🏆
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                        { rank: 1, name: 'Arjun Sharma', score: 2840, badge: '🥇' },
                        { rank: 2, name: 'Priya Nair', score: 2610, badge: '🥈' },
                        { rank: 3, name: 'Rahul Gupta', score: 2450, badge: '🥉' },
                        { rank: 4, name: 'Sneha Patel', score: 2200, badge: '⭐' },
                        { rank: 5, name: 'Vikram Singh', score: 1980, badge: '⭐' },
                    ].map(user => (
                        <div key={user.rank} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '0.75rem 1rem', background: user.rank <= 3 ? 'rgba(79,70,229,0.05)' : 'var(--gray-50)',
                            borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-100)',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ fontSize: '1.25rem' }}>{user.badge}</span>
                                <span style={{ fontWeight: 600, color: 'var(--gray-800)' }}>#{user.rank} {user.name}</span>
                            </div>
                            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{user.score.toLocaleString()} pts</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
