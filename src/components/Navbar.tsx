/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, User, Briefcase, Calendar, Compass, Home as HomeIcon, LogIn } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, currentUser, onLogout }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'my-booking', label: 'My Booking', icon: Calendar, requireAuth: true },
    { id: 'profile', label: 'Profile', icon: User, requireAuth: true },
  ];

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-surface/80 backdrop-blur-md shadow-sm border-b border-brand-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <button
            id="logo-button"
            onClick={() => handleNavigate('home')}
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
              <Briefcase className="w-5.5 h-5.5 text-white" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-serif text-xl font-bold tracking-tight text-brand-text-primary leading-tight">
                Work <span className="text-brand-primary">Well</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-brand-text-secondary -mt-1 font-semibold">
                Open Office Space
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              if (item.requireAuth && !currentUser) return null;
              const isActive = currentPage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => handleNavigate(item.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium tracking-wide flex items-center space-x-2 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-brand-primary bg-brand-primary/5'
                      : 'text-brand-text-secondary hover:text-brand-text-primary hover:bg-brand-bg'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* User Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {currentUser ? (
              <div className="flex items-center space-x-3.5 pl-4 border-l border-brand-border">
                <button
                  id="navbar-profile-trigger"
                  onClick={() => handleNavigate('profile')}
                  className="flex items-center space-x-2.5 group cursor-pointer text-left"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.fullName}
                    className="w-9 h-9 rounded-full object-cover border-2 border-brand-primary/20 group-hover:border-brand-primary transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="text-xs font-semibold text-brand-text-primary leading-tight group-hover:text-brand-primary transition-colors">
                      {currentUser.fullName}
                    </p>
                    <p className="text-[10px] text-brand-text-secondary leading-none">Verified Customer</p>
                  </div>
                </button>
                <button
                  id="navbar-logout-button"
                  onClick={onLogout}
                  className="text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <button
                id="navbar-login-button"
                onClick={() => handleNavigate('login')}
                className="flex items-center space-x-2 px-5 py-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white font-medium text-sm rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk / Daftar</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl text-brand-text-secondary hover:text-brand-text-primary hover:bg-brand-bg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden bg-brand-surface border-b border-brand-border animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1.5 sm:px-3">
            {navItems.map((item) => {
              if (item.requireAuth && !currentUser) return null;
              const isActive = currentPage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium flex items-center space-x-3 ${
                    isActive
                      ? 'text-brand-primary bg-brand-primary/5 font-semibold'
                      : 'text-brand-text-secondary hover:bg-brand-bg hover:text-brand-text-primary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Mobile Auth Button */}
            <div className="pt-4 pb-2 border-t border-brand-border mt-3 px-2">
              {currentUser ? (
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.fullName}
                      className="w-11 h-11 rounded-full object-cover border border-brand-primary/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="text-sm font-semibold text-brand-text-primary">{currentUser.fullName}</p>
                      <p className="text-xs text-brand-text-secondary">{currentUser.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleNavigate('profile')}
                      className="text-center py-2 bg-brand-bg hover:bg-brand-accent/20 text-brand-text-primary text-xs font-semibold rounded-lg transition-colors"
                    >
                      Profil Saya
                    </button>
                    <button
                      onClick={onLogout}
                      className="text-center py-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-lg transition-colors"
                    >
                      Keluar
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => handleNavigate('login')}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-brand-primary text-white text-sm font-medium rounded-xl shadow-sm"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Masuk / Daftar Akun</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
