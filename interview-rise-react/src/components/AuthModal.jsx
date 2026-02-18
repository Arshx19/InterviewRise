import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ onClose }) {
    const { login, signup } = useAuth();
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        let result;
        if (isLoginMode) {
            result = login(email, password);
        } else {
            result = signup(email, password, name);
        }
        if (result.success) {
            onClose();
        } else {
            setError(result.error);
        }
    };

    const toggleMode = () => {
        setIsLoginMode(prev => !prev);
        setError('');
        setEmail('');
        setPassword('');
        setName('');
    };

    return (
        <div
            className="modal-backdrop"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div
                style={{
                    background: '#fff',
                    borderRadius: '0.75rem',
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                    padding: '2rem',
                    width: '90%',
                    maxWidth: '480px',
                    margin: '5rem auto 2rem',
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)' }}>
                        {isLoginMode ? 'Login to InterviewRise' : 'Create New Account'}
                    </h2>
                    <button
                        onClick={onClose}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)', padding: '0.25rem' }}
                        aria-label="Close modal"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {!isLoginMode && (
                            <input
                                id="auth-name"
                                type="text"
                                placeholder="Full Name or Display Name"
                                className="input"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required={!isLoginMode}
                            />
                        )}
                        <input
                            id="auth-email"
                            type="email"
                            placeholder="Email Address"
                            className="input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            id="auth-password"
                            type="password"
                            placeholder="Password (min 6 characters)"
                            className="input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        {error && (
                            <p id="auth-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{error}</p>
                        )}
                    </div>

                    <button
                        id="auth-submit-btn"
                        type="submit"
                        className="btn btn-primary btn-full btn-lg"
                        style={{ marginTop: '1.5rem' }}
                    >
                        {isLoginMode ? 'Login' : 'Sign Up'}
                    </button>
                </form>

                <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--gray-600)' }}>
                        {isLoginMode ? "Don't have an account?" : "Already have an account?"}
                    </span>
                    <button
                        id="auth-switch-btn"
                        onClick={toggleMode}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontWeight: 500, marginLeft: '0.25rem' }}
                    >
                        {isLoginMode ? 'Sign Up' : 'Login'}
                    </button>
                </div>
            </div>
        </div>
    );
}
