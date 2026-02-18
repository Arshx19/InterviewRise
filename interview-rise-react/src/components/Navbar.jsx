import { useAuth } from '../context/AuthContext';

const NAV_TABS = [
    { view: 'dashboard', label: 'Dashboard' },
    { view: 'progress', label: 'Progress' },
    { view: 'aptitude', label: 'Aptitude' },
    { view: 'coding', label: 'Coding' },
    { view: 'verbal', label: 'Verbal Ability' },
    { view: 'mock', label: 'Mock Interviews' },
    { view: 'community', label: 'Community Feedback' },
    { view: 'resume', label: 'Resume Builder' },
];

// Subviews that should highlight a parent tab
const PARENT_VIEW_MAP = {
    'resume-editor': 'resume',
    'mock-interview-active': 'mock',
    'mock-summary': 'mock',
    'profile-summary': null,
};

export default function Navbar({ currentView, onSetView, onShowAuth }) {
    const { isAuthenticated, currentUser, logout } = useAuth();

    const handleLogout = () => {
        logout();
        onSetView('dashboard');
    };

    // Determine which tab should appear active
    const activeTabView = PARENT_VIEW_MAP[currentView] !== undefined
        ? PARENT_VIEW_MAP[currentView]
        : currentView;

    return (
        <header style={{ position: 'sticky', top: 0, zIndex: 40, background: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.07)' }}>
            <nav style={{
                maxWidth: '80rem',
                margin: '0 auto',
                padding: '0 1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '5rem',
            }}>
                {/* Logo */}
                <div
                    id="site-logo"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
                    onClick={() => onSetView('dashboard')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && onSetView('dashboard')}
                    aria-label="Go to dashboard"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '2rem', height: '2rem', color: 'var(--primary)' }} viewBox="0 0 20 20" fill="currentColor">
                        <path d="M5 4a1 1 0 011-1h8a1 1 0 011 1v12a1 1 0 01-1 1H6a1 1 0 01-1-1V4zM7 8a1 1 0 000 2h6a1 1 0 100-2H7zM7 12a1 1 0 000 2h6a1 1 0 100-2H7z" />
                    </svg>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)' }}>
                        Interview<span style={{ color: 'var(--primary)' }}>Rise</span>
                    </span>
                </div>

                {/* Auth Controls */}
                <div id="auth-controls">
                    {isAuthenticated ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <button
                                onClick={() => onSetView('profile-summary')}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: 'var(--gray-700)', fontWeight: 500, fontSize: '0.875rem',
                                    transition: 'color 0.15s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                                onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-700)'}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span className="sm:inline" style={{ display: 'none' }}>{currentUser?.name}'s Profile</span>
                                <span style={{ display: 'inline' }} className="sm:hidden">{currentUser?.name}</span>
                            </button>
                            <button
                                onClick={handleLogout}
                                className="btn btn-secondary btn-pill btn-sm"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={onShowAuth}
                            className="btn btn-primary btn-pill"
                        >
                            Login / Sign Up
                        </button>
                    )}
                </div>
            </nav>

            {/* Navigation Tabs */}
            <div id="main-nav-tabs" style={{ background: 'var(--gray-100)', borderTop: '1px solid var(--gray-200)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
                    <div style={{
                        display: 'flex',
                        gap: '0.5rem',
                        overflowX: 'auto',
                        whiteSpace: 'nowrap',
                        padding: '0.75rem 1rem',
                        scrollbarWidth: 'none',
                    }}>
                        {NAV_TABS.map(tab => (
                            <button
                                key={tab.view}
                                className={`nav-tab-btn${activeTabView === tab.view ? ' active' : ''}`}
                                data-view={tab.view}
                                onClick={() => onSetView(tab.view)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
}
