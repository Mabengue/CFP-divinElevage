import React, { useState } from 'react';
import {
  LayoutDashboard,
  PawPrint,
  Soup,
  Stethoscope,
  Package,
  Users,
  Search,
  Bell,
  LogOut,
  User as UserIcon,
  Utensils,
  PackageCheck,
  Scale,
  Menu,
  X,
  Image as ImageIcon,
  Store,
  ShoppingCart
} from 'lucide-react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const SidebarItem = ({ icon, label, to, active, onClick }: { icon: React.ReactNode, label: string, to: string, active: boolean, onClick?: () => void }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active
      ? 'bg-emerald-800/50 text-emerald-400 border border-emerald-700/50'
      : 'text-emerald-100/60 hover:bg-emerald-800/30 hover:text-emerald-100'
      }`}>
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AD';

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-[#F5F2ED]">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-stone-900/50 z-30 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-64 bg-[#1A3026] text-white flex flex-col p-6 fixed h-full z-40 transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between mb-12 px-2">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <LeafDashboardIcon />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Divin Élevage</h1>
              <p className="text-[10px] text-emerald-400/60 uppercase tracking-widest font-bold">Gestion de Ranch</p>
            </div>
          </Link>
          <button onClick={closeSidebar} className="lg:hidden p-1 hover:bg-emerald-800/50 rounded-lg text-emerald-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto pr-2 pb-2">
          <SidebarItem
            icon={<LayoutDashboard className="w-5 h-5" />}
            label="Tableau de bord"
            to="/dashboard"
            active={location.pathname === '/dashboard'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<PawPrint className="w-5 h-5" />}
            label="Animaux"
            to="/dashboard/animaux"
            active={location.pathname === '/dashboard/animaux'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<Scale className="w-5 h-5" />}
            label="Suivi Santé"
            to="/dashboard/info-variable"
            active={location.pathname === '/dashboard/info-variable'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<Soup className="w-5 h-5" />}
            label="Alimentation"
            to="/dashboard/alimentation"
            active={location.pathname === '/dashboard/alimentation'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<Stethoscope className="w-5 h-5" />}
            label="Soins"
            to="/dashboard/veterinaire"
            active={location.pathname === '/dashboard/veterinaire'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<Utensils className="w-5 h-5" />}
            label="Aliments"
            to="/dashboard/aliments"
            active={location.pathname === '/dashboard/aliments'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<PackageCheck className="w-5 h-5" />}
            label="Stocks"
            to="/dashboard/stocks"
            active={location.pathname === '/dashboard/stocks'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<Users className="w-5 h-5" />}
            label="Employés"
            to="/dashboard/employes"
            active={location.pathname === '/dashboard/employes'}
            onClick={closeSidebar}
          />
          <div className="pt-4 mt-4 border-t border-emerald-800/50"></div>
          <SidebarItem
            icon={<ImageIcon className="w-5 h-5" />}
            label="Images Accueil"
            to="/dashboard/carousel-images"
            active={location.pathname === '/dashboard/carousel-images'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<Store className="w-5 h-5" />}
            label="Boutique"
            to="/dashboard/products"
            active={location.pathname === '/dashboard/products'}
            onClick={closeSidebar}
          />
          <SidebarItem
            icon={<ShoppingCart className="w-5 h-5" />}
            label="Commandes"
            to="/dashboard/commandes"
            active={location.pathname.startsWith('/dashboard/commandes')}
            onClick={closeSidebar}
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-emerald-800/50">
          <div className="flex items-center gap-3 px-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
              {initials}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate">{user?.name ?? 'Utilisateur'}</p>
              <p className="text-xs text-emerald-400/60 truncate">{user?.email ?? ''}</p>
              <span className="inline-block mt-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-800/60 text-emerald-400 uppercase tracking-wide">
                {user?.role}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-0 w-full overflow-x-hidden">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-stone-200 px-4 md:px-10 py-4 flex justify-between items-center bg-[#F5F2ED]/50">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-stone-100 rounded-xl text-stone-600 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="bg-white border border-stone-200 rounded-xl py-2 pl-11 pr-4 text-sm focus:ring-2 focus:ring-emerald-500 transition-all w-64 shadow-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <button className="hidden sm:flex p-2.5 bg-white border border-stone-200 rounded-xl text-stone-600 hover:bg-stone-50 transition-all relative shadow-sm">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="hidden sm:block h-8 w-px bg-stone-200 mx-2"></div>

            <div className="flex items-center gap-2 md:gap-4">
              <div className="group relative">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs md:text-sm cursor-pointer border-2 border-white shadow-md">
                  {initials}
                </div>
              </div>

              <div className="flex items-center gap-1 md:gap-2">
                <Link
                  to="/dashboard/profil"
                  className="p-2 bg-white border border-stone-200 rounded-xl text-stone-600 hover:text-emerald-600 hover:border-emerald-200 transition-all flex items-center gap-2 shadow-sm"
                  title="Mon Profil"
                >
                  <UserIcon className="w-4 h-4" />
                  <span className="text-xs font-bold hidden xl:inline">Profil</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 bg-white border border-stone-200 rounded-xl text-red-500 hover:bg-red-50 hover:border-red-200 transition-all flex items-center gap-2 shadow-sm"
                  title="Déconnexion"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-xs font-bold hidden xl:inline">Deconnexion</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

const LeafDashboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" />
  </svg>
);
