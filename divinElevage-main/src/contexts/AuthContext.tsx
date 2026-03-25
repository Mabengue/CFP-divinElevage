import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

// ─── Types ────────────────────────────────────────────────────────────────────

export type UserRole = 'admin' | 'employe' | 'veterinaire' | 'user' | 'en-attente';

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    phone?: string;
    poste?: string;
    salaire?: number;
    specialite?: string;
}

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>;
    logout: () => Promise<void>;
    isAuthenticated: boolean;
    isPending: boolean;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('auth_token'));
    const [loading, setLoading] = useState<boolean>(true);

    // Restaurer la session depuis le localStorage
    useEffect(() => {
        const storedToken = localStorage.getItem('auth_token');
        if (storedToken) {
            api.get('/auth/me')
                .then((res) => {
                    setUser(res.data);
                    setToken(storedToken);
                })
                .catch(() => {
                    // Token invalide / expiré
                    localStorage.removeItem('auth_token');
                    setToken(null);
                    setUser(null);
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const res = await api.post('/auth/login', { email, password });
        const { token: newToken, user: newUser } = res.data;
        localStorage.setItem('auth_token', newToken);
        setToken(newToken);
        setUser(newUser);
    }, []);

    const register = useCallback(async (
        name: string,
        email: string,
        password: string,
        passwordConfirmation: string
    ) => {
        const res = await api.post('/auth/register', {
            name,
            email,
            password,
            password_confirmation: passwordConfirmation,
        });
        const { token: newToken, user: newUser } = res.data;
        localStorage.setItem('auth_token', newToken);
        setToken(newToken);
        setUser(newUser);
    }, []);

    const logout = useCallback(async () => {
        try {
            await api.post('/auth/logout');
        } catch {
            // Même si la requête échoue, on nettoie localement
        } finally {
            localStorage.removeItem('auth_token');
            setToken(null);
            setUser(null);
        }
    }, []);

    return (
        <AuthContext.Provider value={{
            user,
            token,
            loading,
            login,
            register,
            logout,
            isAuthenticated: !!user,
            isPending: user?.role === 'en-attente',
        }}>
            {children}
        </AuthContext.Provider>
    );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
