/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Lock, User, Phone, Briefcase, Sparkles, ChevronLeft, Check } from 'lucide-react';

interface RegisterProps {
  onRegisterSuccess: (user: { fullName: string; email: string; phone: string; avatar: string }) => void;
  setCurrentPage: (page: string) => void;
}

export default function Register({ onRegisterSuccess, setCurrentPage }: RegisterProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !phone || !password || !confirmPassword) {
      setErrorMsg('Semua kolom formulir pendaftaran wajib diisi.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    if (!agreeTerms) {
      setErrorMsg('Anda harus menyetujui Syarat dan Ketentuan layanan Work Well.');
      return;
    }

    // Success - pass up to parent state to mock authenticate
    onRegisterSuccess({
      fullName: fullName,
      email: email,
      phone: phone,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    });
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="register-page" className="min-h-screen flex bg-brand-bg pt-20 animate-fade-in">
      {/* LEFT SIDE: Splash Image (Consistently paired with Login) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-brand-secondary overflow-hidden items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
            alt="Beautiful Cafe Co-working Space"
            className="w-full h-full object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary via-brand-secondary/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-md px-8 text-white space-y-6">
          <div className="inline-flex items-center space-x-2 bg-brand-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-brand-accent" />
            <span>Premium Workspace Marketplace</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-serif text-3.5xl font-extrabold tracking-tight leading-tight">
              Bekerja di Mana Saja dengan Akses Seamless harian.
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Daftarkan diri Anda hari ini dan mulai memesan Open Office Space berkualitas tinggi di ratusan lokasi terverifikasi di seluruh Indonesia.
            </p>
          </div>

          <div className="pt-6 border-t border-gray-600/40 flex items-center space-x-4 text-xs text-gray-400">
            <div className="flex items-center space-x-1.5">
              <Check className="w-4 h-4 text-brand-accent" />
              <span>Tanpa Biaya Bulanan</span>
            </div>
            <div className="w-px h-8 bg-gray-600/40"></div>
            <div className="flex items-center space-x-1.5">
              <Check className="w-4 h-4 text-brand-accent" />
              <span>Bayar Per Jam Saja</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Register form inputs panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16">
        <div className="w-full max-w-md space-y-7 bg-brand-surface p-8 sm:p-10 rounded-3xl border border-brand-border shadow-xl">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 text-brand-primary flex items-center justify-center mx-auto">
              <Briefcase className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-extrabold text-brand-text-primary tracking-tight">
              Daftar Akun Work Well
            </h2>
            <p className="text-xs text-brand-text-secondary">
              Lengkapi formulir singkat di bawah ini untuk memulai produktivitas Anda.
            </p>
          </div>

          {/* Form alert */}
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700 font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Core inputs fields */}
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            {/* Full name input */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                Nama Lengkap
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Edivho Wijaya"
                  className="w-full pl-9 pr-4 py-2 bg-brand-bg border border-brand-border rounded-xl text-xs focus:outline-hidden focus:border-brand-primary font-medium"
                />
                <User className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
              </div>
            </div>

            {/* Email input */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                Alamat Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full pl-9 pr-4 py-2 bg-brand-bg border border-brand-border rounded-xl text-xs focus:outline-hidden focus:border-brand-primary font-medium"
                />
                <Mail className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                Nomor Handphone (HP)
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Contoh: +62 812-3456-7890"
                  className="w-full pl-9 pr-4 py-2 bg-brand-bg border border-brand-border rounded-xl text-xs focus:outline-hidden focus:border-brand-primary font-medium"
                />
                <Phone className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                Kata Sandi (Password)
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 karakter"
                  className="w-full pl-9 pr-4 py-2 bg-brand-bg border border-brand-border rounded-xl text-xs focus:outline-hidden focus:border-brand-primary"
                />
                <Lock className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                Konfirmasi Kata Sandi
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang kata sandi"
                  className="w-full pl-9 pr-4 py-2 bg-brand-bg border border-brand-border rounded-xl text-xs focus:outline-hidden focus:border-brand-primary"
                />
                <Lock className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
              </div>
            </div>

            {/* Checkbox Terms and conditions */}
            <div className="pt-1 flex items-start text-[11px] text-brand-text-primary font-medium leading-normal">
              <label className="flex items-start space-x-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="rounded-md border-brand-border text-brand-primary focus:ring-brand-primary/40 w-4 h-4 accent-brand-primary mt-0.5 shrink-0"
                />
                <span>
                  Saya setuju dengan <b className="text-brand-primary">Syarat & Ketentuan</b> serta <b className="text-brand-primary">Kebijakan Privasi</b> platform Work Well Indonesia.
                </span>
              </label>
            </div>

            {/* Primary Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-xs rounded-xl tracking-wide shadow-md hover:scale-[1.01] transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>Daftar Sekarang</span>
            </button>
          </form>

          {/* Form Footer links */}
          <div className="text-center text-xs border-t border-brand-border pt-4">
            <span className="text-brand-text-secondary">Sudah memiliki akun?</span>{' '}
            <button
              onClick={() => {
                setCurrentPage('login');
                window.scrollTo({ top: 0 });
              }}
              className="text-brand-primary font-bold hover:underline cursor-pointer flex items-center justify-center space-x-1 mx-auto mt-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Masuk dengan Akun Lama</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
