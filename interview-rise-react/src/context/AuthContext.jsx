import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        try {
            const userJson = localStorage.getItem('interviewRiseUser');
            return !!userJson;
        } catch {
            return false;
        }
    });

    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const userJson = localStorage.getItem('interviewRiseUser');
            return userJson ? JSON.parse(userJson) : null;
        } catch {
            return null;
        }
    });

    const login = useCallback((email, password) => {
        if (!email || password.length < 6) {
            return { success: false, error: "Please enter a valid email and a password of at least 6 characters." };
        }
        const user = { email, name: email.split('@')[0], date: new Date().toISOString() };
        localStorage.setItem('interviewRiseUser', JSON.stringify(user));
        setCurrentUser(user);
        setIsAuthenticated(true);
        return { success: true };
    }, []);

    const signup = useCallback((email, password, name) => {
        if (!email || password.length < 6 || !name) {
            return { success: false, error: "Please enter a valid email, a strong password (min 6 chars), and your name." };
        }
        const user = { email, name, date: new Date().toISOString(), progress: 0 };
        localStorage.setItem('interviewRiseUser', JSON.stringify(user));
        setCurrentUser(user);
        setIsAuthenticated(true);
        return { success: true };
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('interviewRiseUser');
        setCurrentUser(null);
        setIsAuthenticated(false);
    }, []);

    return (
        <AuthContext.Provider value={{ isAuthenticated, currentUser, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
