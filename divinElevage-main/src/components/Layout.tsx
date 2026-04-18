import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Leaf,
  Menu,
  X,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Lock,
  ArrowRight,
  User,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

const LoginModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login, register, isPending } = useAuth();

  // Réinitialiser le formulaire à chaque ouverture / changement de mode
  useEffect(() => {
    setError(null);
    setName('');
    setEmail('');
    setPassword('');
    setPasswordConfirmation('');
  }, [isOpen, isLogin]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
        onClose();
        // Redirection gérée par ProtectedRoute selon le rôle
        navigate('/dashboard');
      } else {
        if (password !== passwordConfirmation) {
          setError('Les mots de passe ne correspondent pas.');
          setIsLoading(false);
          return;
        }
        await register(name, email, password, passwordConfirmation);
        onClose();
        navigate('/pending');
      }
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string; errors?: Record<string, string[]> } } };
      if (axiosErr.response?.data?.errors) {
        const firstError = Object.values(axiosErr.response.data.errors)[0];
        setError(Array.isArray(firstError) ? firstError[0] : String(firstError));
      } else if (axiosErr.response?.data?.message) {
        setError(axiosErr.response.data.message);
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-emerald-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-emerald-900/40 hover:text-emerald-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-emerald-800 p-1.5 rounded-lg">
                  <Leaf className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-bold text-emerald-950">Divin Élevage</span>
              </div>

              <h2 className="text-3xl font-bold text-emerald-950 mb-2">
                {isLogin ? 'Bon retour !' : 'Rejoignez-nous'}
              </h2>
              <p className="text-emerald-900/60 mb-8">
                {isLogin
                  ? 'Connectez-vous pour gérer votre exploitation.'
                  : 'Créez votre compte pour commencer l\'aventure.'}
              </p>

              <form className="space-y-4" onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" />
                    <input
                      type="text"
                      placeholder="Nom complet"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-emerald-50/50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                )}
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" />
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-emerald-50/50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500 transition-all"
                    required
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" />
                  <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-emerald-50/50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500 transition-all"
                    required
                  />
                </div>

                {!isLogin && (
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" />
                    <input
                      type="password"
                      placeholder="Confirmer le mot de passe"
                      value={passwordConfirmation}
                      onChange={(e) => setPasswordConfirmation(e.target.value)}
                      className="w-full bg-emerald-50/50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500 transition-all"
                      required
                    />
                  </div>
                )}

                {isLogin && (
                  <div className="text-right">
                    <button type="button" className="text-sm font-medium text-emerald-700 hover:text-emerald-900 transition-colors">
                      Mot de passe oublié ?
                    </button>
                  </div>
                )}

                {/* Message d'erreur */}
                {error && (
                  <div className="flex items-start gap-2 bg-red-50 text-red-700 rounded-2xl px-4 py-3 text-sm">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-emerald-900 text-white py-4 rounded-2xl font-bold hover:bg-emerald-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 group mt-4"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      {isLogin ? 'Se connecter' : 'Créer un compte'}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-emerald-50 text-center">
                <p className="text-emerald-900/60 text-sm">
                  {isLogin ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
                  <button
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="ml-2 font-bold text-emerald-900 hover:text-emerald-700 transition-colors"
                  >
                    {isLogin ? 'Inscrivez-vous' : 'Connectez-vous'}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ onLoginClick }: { onLoginClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À Propos', href: '#a-propos' },
    { name: 'Formation', href: '#formation' },
    { name: 'Nos Produits', href: '#produits' },
    { name: 'Galerie', href: '#galerie' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthAction = async () => {
    if (isAuthenticated) {
      await logout();
      navigate('/');
    } else {
      onLoginClick();
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <a href="#home" className="flex items-center gap-2">
            <div className="bg-emerald-800 p-1.5 rounded-lg">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-emerald-950">Divin Élevage et Formation</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${activeSection === link.href.substring(1)
                  ? 'text-emerald-700'
                  : 'text-emerald-950/60 hover:text-emerald-700'
                  }`}
              >
                {link.name}
              </a>
            ))}
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="bg-emerald-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-all shadow-sm"
                >
                  Dashboard
                </button>
                <button
                  onClick={handleAuthAction}
                  className="border border-emerald-200 text-emerald-700 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-50 transition-all"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="bg-emerald-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-all shadow-sm"
              >
                Se Connecter
              </button>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-emerald-950 p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100 absolute w-full"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-4 text-base font-medium ${activeSection === link.href.substring(1)
                    ? 'text-emerald-700'
                    : 'text-emerald-950/60'
                    }`}
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleAuthAction();
                }}
                className="w-full mt-4 bg-emerald-900 text-white px-6 py-3 rounded-lg text-base font-semibold"
              >
                {isAuthenticated ? 'Déconnexion' : 'Se Connecter'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-800 p-2 rounded-xl">
              <Leaf className="w-8 h-8" />
            </div>
            <span className="text-2xl font-bold">Divin Élevage</span>
          </div>

          <div className="flex gap-10">
            <a href="#" className="text-white/60 hover:text-white transition-colors"><Facebook /></a>
            <a href="#" className="text-white/60 hover:text-white transition-colors"><Instagram /></a>
            <a href="#" className="text-white/60 hover:text-white transition-colors"><Linkedin /></a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10 gap-6">
          <p className="text-white/40 text-sm">© 2026 Divin Élevage. Tous droits réservés.</p>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Developper par Krypton technologies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900 scroll-smooth">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <main>
        {children}
      </main>
      <Footer />
    </div>
  );
};
