import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
    children: React.ReactNode;
    /** Si false, refuse les rôles non encore approuvés */
    allowPending?: boolean;
}

/**
 * Guard de route :
 * - Non authentifié → redirige vers "/" (la landing page ouvre le modal).
 * - Rôle "en-attente" → redirige vers "/pending".
 * - Sinon → affiche le contenu.
 */
const ProtectedRoute = ({ children, allowPending = false }: ProtectedRouteProps) => {
    const { isAuthenticated, isPending, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F5F2ED]">
                <div className="w-10 h-10 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    if (isPending && !allowPending) {
        return <Navigate to="/pending" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
