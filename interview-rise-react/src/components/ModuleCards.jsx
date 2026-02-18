import { moduleContent } from '../data/constants';

export default function ModuleCards({ moduleKey }) {
    const content = moduleContent[moduleKey];
    if (!content) return null;

    const getBadgeClass = (type) => {
        if (type === 'Quiz') return 'badge badge-quiz';
        if (type === 'Tutorial') return 'badge badge-tutorial';
        return 'badge badge-exercise';
    };

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1rem',
        }}>
            {content.map((item, idx) => (
                <div key={idx} className="card" style={{ background: '#fff', padding: '1.25rem', border: '1px solid var(--gray-100)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gray-900)', lineHeight: 1.3, flex: 1, marginRight: '0.5rem' }}>
                            {item.title}
                        </h3>
                        <span className={getBadgeClass(item.type)}>{item.type}</span>
                    </div>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                        {item.description}
                    </p>
                    <a
                        href={item.link}
                        style={{
                            color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem',
                            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem',
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--primary-dark)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--primary)'}
                    >
                        Start Now
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            ))}
        </div>
    );
}
