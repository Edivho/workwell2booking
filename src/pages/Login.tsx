/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Lock, LogIn, ChevronRight, Sparkles, Briefcase } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: { fullName: string; email: string; phone: string; avatar: string }) => void;
  setCurrentPage: (page: string) => void;
}

export default function Login({ onLoginSuccess, setCurrentPage }: LoginProps) {
  const [email, setEmail] = useState('edivho01@gmail.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Silakan isi email dan kata sandi Anda.');
      return;
    }
    // Simulate simple successful authentication
    onLoginSuccess({
      fullName: 'Edivho',
      email: email,
      phone: '+62 812-3456-7890',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
    });
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoogleLogin = () => {
    // Simulate standard Google authentication proxy
    onLoginSuccess({
      fullName: 'Edivho Google',
      email: 'edivho01@gmail.com',
      phone: '+62 821-9988-1122',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    });
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="login-page" className="min-h-screen flex bg-brand-bg pt-20 animate-fade-in">
      {/* LEFT SIDE: Splash Image & Brand overlay (Visible on lg/md) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-brand-secondary overflow-hidden items-center justify-center">
        {/* Full-bleed modern cafe co-working background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=80"
            alt="Modern Cafe Coworking"
            className="w-full h-full object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary via-brand-secondary/40 to-transparent"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-md px-8 text-white space-y-6">
          <div className="inline-flex items-center space-x-2 bg-brand-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-brand-accent animate-pulse" />
            <span>Open Office Space</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-serif text-3.5xl font-extrabold tracking-tight leading-tight">
              Ruang Kerja Produktif di Coffee Shop Favorit Anda.
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Bergabunglah dengan ekosistem Work Well. Pesan meja kerja premium, nikmati Wi-Fi berkecepatan tinggi, dan dapatkan voucher minum gratis di seluruh kota Indonesia.
            </p>
          </div>

          <div className="pt-6 border-t border-gray-600/40 flex items-center space-x-4 text-xs text-gray-400">
            <div>
              <b className="text-white block text-sm">150+</b>
              <span>Mitra Coffee Shop</span>
            </div>
            <div className="w-px h-8 bg-gray-600/40"></div>
            <div>
              <b className="text-white block text-sm">20k+</b>
              <span>Jam Terpesan</span>
            </div>
            <div className="w-px h-8 bg-gray-600/40"></div>
            <div>
              <b className="text-white block text-sm">4.9/5</b>
              <span>Rating Rata-rata</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Auth Login Form (5 columns) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16">
        <div className="w-full max-w-md space-y-8 bg-brand-surface p-8 sm:p-10 rounded-3xl border border-brand-border shadow-xl">
          {/* Form Header */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary flex items-center justify-center mx-auto shadow-md">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h2 className="font-serif text-2xl font-extrabold text-brand-text-primary tracking-tight">
              Selamat Datang Kembali
            </h2>
            <p className="text-xs text-brand-text-secondary">
              Masuk ke akun Work Well Anda untuk melanjutkan pemesanan workspace.
            </p>
          </div>

          {/* Form alerts */}
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700 font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Inputs form */}
          <form onSubmit={handleLoginSubmit} className="space-y-5">
            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                Alamat Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm focus:outline-hidden focus:border-brand-primary font-medium"
                />
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-brand-text-secondary" />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                <label>Kata Sandi</label>
                <button
                  type="button"
                  onClick={() => alert('Fitur pemulihan kata sandi dikirimkan ke email Anda.')}
                  className="text-brand-primary lowercase hover:underline"
                >
                  Lupa password?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm focus:outline-hidden focus:border-brand-primary"
                />
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-brand-text-secondary" />
              </div>
            </div>

            {/* Remember me row */}
            <div className="flex items-center justify-between text-xs text-brand-text-primary font-medium">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded-md border-brand-border text-brand-primary focus:ring-brand-primary/40 w-4 h-4 accent-brand-primary"
                />
                <span>Ingat saya di perangkat ini</span>
              </label>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-brand-primary hover:bg-brand-primary/95 text-white font-semibold text-sm rounded-xl tracking-wide shadow-md hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <LogIn className="w-4.5 h-4.5" />
              <span>Masuk Akun Sekarang</span>
            </button>
          </form>

          {/* Social separator */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-brand-border"></div>
            <span className="flex-shrink mx-4 text-[10px] text-brand-text-secondary uppercase tracking-widest font-bold">
              Atau masuk melalui
            </span>
            <div className="flex-grow border-t border-brand-border"></div>
          </div>

          {/* Google Sign-in */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-3 border border-brand-border hover:bg-brand-bg rounded-xl text-xs font-semibold text-brand-text-primary flex items-center justify-center space-x-2.5 transition-colors cursor-pointer shadow-xs"
          >
            {/* Custom Google Vector Logo */}
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.53-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-8.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.11 0-5.74-2.11-6.68-4.96H1.21v3.15C3.18 21.88 7.39 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.32 14.24A7.16 7.16 0 0 1 4.93 12c0-.79.13-1.57.39-2.31V6.54H1.21A11.94 11.94 0 0 0 0 12c0 2.01.5 3.91 1.39 5.61l3.93-3.37z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.39 0 3.18 2.12 1.21 5.61l4.11 3.15c.94-2.85 3.57-4.96 6.68-4.96z"
              />
            </svg>
            <span>Masuk dengan Google</span>
          </button>

          {/* Form Footer */}
          <div className="text-center text-xs">
            <span className="text-brand-text-secondary">Belum memiliki akun?</span>{' '}
            <button
              onClick={() => {
                setCurrentPage('register');
                window.scrollTo({ top: 0 });
              }}
              className="text-brand-primary font-bold hover:underline cursor-pointer flex items-center justify-center space-x-1 mx-auto mt-1"
            >
              <span>Daftar Akun Baru</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
