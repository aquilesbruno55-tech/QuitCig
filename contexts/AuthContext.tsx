import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [users, setUsers] = useLocalStorage<User[]>('users', []);
    const [session, setSession] = useLocalStorage<User | null>('session', null);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [bypassAuth, setBypassAuth] = useState(false);

    useEffect(() => {
        // On app load, check for a stored session
        if (session) {
            setCurrentUser(session);
        }
        setLoading(false);
    }, [session]);

    const login = async (email: string, password: string): Promise<boolean> => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            const userSessionData = { name: user.name, email: user.email };
            setCurrentUser(userSessionData);
            setSession(userSessionData); // "Remember Me" functionality
            setBypassAuth(false);
            return true;
        }
        return false;
    };

    const register = async (name: string, email: string, password: string): Promise<boolean> => {
        if (users.some(u => u.email === email)) {
            return false; // User already exists
        }
        const newUser: User = { name, email, password };
        setUsers([...users, newUser]);
        const userSessionData = { name: newUser.name, email: newUser.email };
        setCurrentUser(userSessionData);
        setSession(userSessionData);
        setBypassAuth(false);
        return true;
    };

    const logout = () => {
        setCurrentUser(null);
        setSession(null);
        setBypassAuth(false);
    };

    const value: AuthContextType = {
        currentUser,
        loading,
        login,
        register,
        logout,
        bypassAuth,
        setBypassAuth,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
