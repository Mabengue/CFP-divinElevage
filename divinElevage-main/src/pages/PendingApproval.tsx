import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Clock, LogOut, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function PendingApproval() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-900/10 max-w-md w-full p-10 text-center">
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-10">
                    <div className="bg-emerald-800 p-2 rounded-xl">
                        <Leaf className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold text-emerald-950">Divin Élevage</span>
                </div>

                {/* Icône d'attente */}
                <div className="relative mx-auto w-20 h-20 mb-6">
                    <div className="absolute inset-0 bg-amber-100 rounded-full animate-pulse" />
                    <div className="relative flex items-center justify-center w-full h-full">
                        <Clock className="w-10 h-10 text-amber-600" />
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-emerald-950 mb-2">
                    Compte en attente
                </h1>
                <p className="text-emerald-900/60 mb-2">
                    Bonjour <span className="font-semibold text-emerald-800">{user?.name}</span> !
                </p>
                <p className="text-emerald-900/60 mb-8 text-sm leading-relaxed">
                    Votre inscription a bien été enregistrée. Un administrateur doit valider
                    votre compte avant que vous puissiez accéder à la plateforme.
                    Vous recevrez une notification dès l'approbation.
                </p>

                {/* Étapes */}
                <div className="space-y-3 text-left mb-10">
                    <div className="flex items-center gap-3 bg-emerald-50 rounded-2xl px-4 py-3">
                        <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                        <span className="text-sm text-emerald-900 font-medium">Inscription complétée</span>
                    </div>
                    <div className="flex items-center gap-3 bg-amber-50 rounded-2xl px-4 py-3">
                        <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                        <span className="text-sm text-amber-800 font-medium">Validation par un administrateur</span>
                    </div>
                    <div className="flex items-center gap-3 bg-stone-50 rounded-2xl px-4 py-3 opacity-50">
                        <div className="w-5 h-5 rounded-full border-2 border-stone-300 shrink-0" />
                        <span className="text-sm text-stone-500 font-medium">Accès au tableau de bord</span>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 border-2 border-emerald-900/10 text-emerald-900/60 hover:border-red-200 hover:text-red-600 hover:bg-red-50 rounded-2xl py-3 font-semibold transition-all"
                >
                    <LogOut className="w-4 h-4" />
                    Se déconnecter
                </button>
            </div>
        </div>
    );
}
