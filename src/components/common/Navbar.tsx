import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Code2,
  FolderGit2,
  User,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Sparkles,
  ShoppingBag,
  MessageSquare,
  ChevronDown,
} from 'lucide-react';
import { ISiteSettings } from '../../types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, param?: string) => void;
  settings?: ISiteSettings | null;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, settings }) => {
  const { user, isAuthenticated, isAdmin, logout, openAuthModal } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string, param?: string) => {
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
    onNavigate(id, param);
  };

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 shadow-2xl shadow-black/60'
          : 'bg-[#0A0A0A]/70 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-600/30 group-hover:bg-blue-500 transition-colors">
            <span className="font-mono text-base font-bold">D</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base tracking-tight text-white">
                DEV<span className="text-blue-500">CRAFT</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                PRO
              </span>
            </div>
            <span className="text-[11px] text-gray-400 hidden sm:block">
              {settings?.developerName || 'Saydur Rahman'}
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-full">
          {navLinks.map(link => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA / User Profile Menu */}
        <div className="hidden md:flex items-center gap-3">
          {/* Direct Marketplace Link */}
          <button
            type="button"
            onClick={() => handleNavClick('projects')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-lg transition-all cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Marketplace</span>
          </button>

          {!isAuthenticated ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="px-3.5 py-1.5 text-xs font-semibold text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm shadow-blue-600/30 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get Started</span>
              </button>
            </div>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2.5 p-1.5 pr-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all cursor-pointer"
              >
                <img
                  src={user?.profileImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'}
                  alt={user?.name}
                  className="w-7 h-7 rounded-md object-cover bg-neutral-800"
                />
                <div className="text-left hidden lg:block">
                  <p className="text-xs font-bold text-gray-200 leading-tight truncate max-w-[110px]">
                    {user?.name}
                  </p>
                  <p className="text-[10px] text-gray-400 capitalize">
                    {isAdmin ? 'Admin' : 'Customer'}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-[#111111] border border-white/10 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <div className="px-4 py-2.5 border-b border-white/5">
                    <p className="text-xs font-bold text-white">{user?.name}</p>
                    <p className="text-[11px] text-gray-400 truncate">{user?.email}</p>
                    <div className="mt-1.5">
                      {isAdmin ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          <ShieldCheck className="w-3 h-3" />
                          System Administrator
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <User className="w-3 h-3" />
                          Verified Customer
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="py-1">
                    {isAdmin ? (
                      <button
                        type="button"
                        onClick={() => handleNavClick('admin')}
                        className="w-full px-4 py-2 text-left text-xs font-semibold text-purple-300 hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-purple-400" />
                        <span>Admin Dashboard</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleNavClick('dashboard')}
                        className="w-full px-4 py-2 text-left text-xs font-semibold text-gray-200 hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                      >
                        <LayoutDashboard className="w-4 h-4 text-blue-400" />
                        <span>My Dashboard</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleNavClick(isAdmin ? 'admin' : 'dashboard', 'orders')}
                      className="w-full px-4 py-2 text-left text-xs text-gray-300 hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                    >
                      <FolderGit2 className="w-4 h-4 text-gray-400" />
                      <span>{isAdmin ? 'All Orders' : 'My Purchased Orders'}</span>
                    </button>
                  </div>

                  <div className="pt-1 border-t border-white/5">
                    <button
                      type="button"
                      onClick={logout}
                      className="w-full px-4 py-2 text-left text-xs font-medium text-rose-400 hover:bg-rose-950/20 flex items-center gap-2.5 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          {!isAuthenticated ? (
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg"
            >
              Sign In
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNavClick(isAdmin ? 'admin' : 'dashboard')}
              className="px-3 py-1.5 bg-white/5 border border-white/10 text-gray-200 text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              {isAdmin ? <ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> : <LayoutDashboard className="w-3.5 h-3.5 text-blue-400" />}
              <span>Dashboard</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-400 hover:text-white rounded-lg bg-white/5 border border-white/10"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-white/10 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2">
          <div className="space-y-1">
            {navLinks.map(link => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  currentPage === link.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('projects')}
              className="w-full py-2.5 px-3 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-bold rounded-lg flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Marketplace</span>
            </button>

            {isAuthenticated && (
              <button
                type="button"
                onClick={logout}
                className="w-full py-2 px-3 bg-rose-500/10 text-rose-300 border border-rose-500/20 text-xs font-bold rounded-lg flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
