'use client';

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './AuthModal';
import {
  GraduationCap,
  Search,
  LayoutDashboard,
  LogOut,
  Sparkles,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

interface NavbarProps {
  currentView?: 'dashboard' | 'search';
  onNavigate?: (view: 'dashboard' | 'search') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView = 'dashboard', onNavigate }) => {
  const { user, isAuthenticated, logout, quickDemoLogin } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (view: 'dashboard' | 'search') => {
    if (onNavigate) {
      onNavigate(view);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-2.5 group text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-700 via-brand-600 to-indigo-800">
                Learniee
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                Parent Hub
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => handleNavClick('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                currentView === 'dashboard'
                  ? 'bg-brand-50 text-brand-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <LayoutDashboard className={`w-4 h-4 ${currentView === 'dashboard' ? 'text-brand-600' : 'text-slate-400'}`} />
              Dashboard
            </button>

            <button
              onClick={() => handleNavClick('search')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                currentView === 'search'
                  ? 'bg-brand-50 text-brand-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <Search className={`w-4 h-4 ${currentView === 'search' ? 'text-brand-600' : 'text-slate-400'}`} />
              Course Search
            </button>
          </nav>

          {/* User Auth Section */}
          <div className="flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-3 p-1.5 pl-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition-all shadow-xs"
                >
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-semibold text-slate-800 leading-tight">
                      {user.name}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Parent of <span className="text-brand-600">{user.childName}</span>
                    </p>
                  </div>
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-500/30"
                  />
                  <ChevronDown className="w-4 h-4 text-slate-400 mr-1" />
                </button>

                {/* Profile Dropdown */}
                {isProfileDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-64 glass-panel rounded-2xl shadow-xl py-2 border border-slate-200/90 text-sm z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    onMouseLeave={() => setIsProfileDropdownOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="font-semibold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      <div className="mt-2 text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md border border-indigo-100 font-medium flex justify-between">
                        <span>Child: {user.childName}</span>
                        <span className="font-semibold">{user.childGrade}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        handleNavClick('dashboard');
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-slate-700 hover:bg-slate-50 hover:text-brand-600 text-left"
                    >
                      <LayoutDashboard className="w-4 h-4 text-slate-400" />
                      Parent Dashboard
                    </button>

                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        handleNavClick('search');
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-slate-700 hover:bg-slate-50 hover:text-brand-600 text-left"
                    >
                      <Search className="w-4 h-4 text-slate-400" />
                      Browse Courses
                    </button>

                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-red-600 hover:bg-red-50 text-left font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={quickDemoLogin}
                  className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 rounded-lg transition-colors"
                  title="Log in instantly as Sarah Jenkins for testing"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  Quick Demo Login
                </button>

                <button
                  onClick={() => openAuth('login')}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-brand-600 transition-colors"
                >
                  Log In
                </button>

                <button
                  onClick={() => openAuth('signup')}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/20 transition-all hover:shadow-lg"
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-4 space-y-2">
            <button
              onClick={() => handleNavClick('dashboard')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-50 text-left"
            >
              <LayoutDashboard className="w-5 h-5 text-brand-600" />
              Dashboard
            </button>
            <button
              onClick={() => handleNavClick('search')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-50 text-left"
            >
              <Search className="w-5 h-5 text-brand-600" />
              Course Search
            </button>

            {!isAuthenticated && (
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={quickDemoLogin}
                  className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg"
                >
                  <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
                  Quick Demo Login (Sarah Jenkins)
                </button>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => openAuth('login')}
                    className="w-full py-2 text-center text-sm font-semibold text-slate-700 border border-slate-200 rounded-lg"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => openAuth('signup')}
                    className="w-full py-2 text-center text-sm font-semibold text-white bg-brand-600 rounded-lg"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Auth Modal Popup */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authMode}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
};
