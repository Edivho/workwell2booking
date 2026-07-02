/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Mail, Phone, Settings, Shield, HelpCircle, LogOut, Check, ArrowRight, Lock, Key, CheckCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileProps {
  currentUser: UserProfile | null;
  onUpdateProfile: (updatedProfile: UserProfile) => void;
  onLogout: () => void;
  setCurrentPage: (page: string) => void;
  accounts?: UserProfile[];
  onUpdateAccountList?: (updatedAccounts: UserProfile[]) => void;
}

export default function Profile({
  currentUser,
  onUpdateProfile,
  onLogout,
  setCurrentPage,
  accounts = [],
  onUpdateAccountList = () => {}
}: ProfileProps) {
  const [activeMenu, setActiveMenu] = useState<'edit' | 'password' | 'privacy' | 'help' | 'accounts'>('edit');

  // Form edit states
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [avatar, setAvatar] = useState(currentUser?.avatar || '');

  // Password edit states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Editable database accounts state
  const [editingAccountEmail, setEditingAccountEmail] = useState<string | null>(null);
  const [editAccName, setEditAccName] = useState('');
  const [editAccPhone, setEditAccPhone] = useState('');
  const [editAccAvatar, setEditAccAvatar] = useState('');

  // Add account form states
  const [isAddingAccount, setIsAddingAccount] = useState(false);
  const [newAccName, setNewAccName] = useState('');
  const [newAccEmail, setNewAccEmail] = useState('');
  const [newAccPhone, setNewAccPhone] = useState('');

  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!currentUser) {
    return (
      <div className="pt-32 text-center max-w-md mx-auto space-y-4 animate-fade-in">
        <p className="text-sm text-brand-text-secondary">Anda belum masuk. Silakan masuk terlebih dahulu.</p>
        <button
          onClick={() => setCurrentPage('login')}
          className="px-5 py-2.5 bg-brand-primary text-white text-xs font-semibold rounded-xl"
        >
          Halaman Masuk (Login)
        </button>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      setFeedbackMsg({ type: 'error', text: 'Semua kolom edit profil harus diisi!' });
      return;
    }
    onUpdateProfile({
      fullName,
      email,
      phone,
      avatar
    });
    setFeedbackMsg({ type: 'success', text: 'Profil berhasil diperbarui!' });
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      setFeedbackMsg({ type: 'error', text: 'Semua kolom password wajib diisi!' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedbackMsg({ type: 'error', text: 'Konfirmasi password baru tidak cocok!' });
      return;
    }
    setFeedbackMsg({ type: 'success', text: 'Kata sandi / password Anda berhasil diubah!' });
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  return (
    <div id="profile-page" className="max-w-6xl mx-auto px-4 pt-32 pb-24 animate-fade-in space-y-10">
      {/* Page header */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text-primary tracking-tight">
          Profil Akun Pengguna
        </h1>
        <p className="text-sm text-brand-text-secondary">
          Atur data diri Anda, ganti kata sandi, dan periksa bantuan terkait keanggotaan Work Well.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: User Summary (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 text-center space-y-5 shadow-xs">
            {/* Big avatar image */}
            <div className="relative w-24 h-24 mx-auto">
              <img
                src={currentUser.avatar}
                alt={currentUser.fullName}
                className="w-full h-full rounded-full object-cover border-4 border-brand-primary/15"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-1 right-1 w-5.5 h-5.5 bg-brand-primary text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm">
                ✓
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="font-serif text-lg font-bold text-brand-text-primary">
                {currentUser.fullName}
              </h2>
              <p className="text-xs text-brand-text-secondary font-medium">{currentUser.email}</p>
              <div className="flex flex-col items-center gap-1.5">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-brand-primary/5 text-brand-primary rounded-full text-[10px] font-bold uppercase tracking-wider">
                  <span>Gold Member</span>
                </div>
                {currentUser.subscription ? (
                  <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 bg-brand-success/10 text-brand-success rounded-full text-[9px] font-bold uppercase tracking-wider">
                    <span>✓ Langganan {currentUser.subscription.type === 'weekly' ? 'Mingguan' : 'Bulanan'}</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 bg-brand-text-secondary/10 text-brand-text-secondary rounded-full text-[9px] font-bold uppercase tracking-wider">
                    <span>Belum Berlangganan</span>
                  </div>
                )}
              </div>
            </div>

            {/* Micro Details stats card */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-border text-xs">
              <div className="bg-brand-bg p-3 rounded-xl border border-brand-border text-center">
                <span className="text-brand-text-secondary uppercase tracking-widest text-[9px] block">
                  Total Booking
                </span>
                <span className="font-sans text-base font-extrabold text-brand-primary mt-1 block">5 Kali</span>
              </div>

              <div className="bg-brand-bg p-3 rounded-xl border border-brand-border text-center">
                <span className="text-brand-text-secondary uppercase tracking-widest text-[9px] block">
                  Status Akun
                </span>
                <span className="font-sans text-xs font-bold text-brand-success mt-1.5 block">VERIFIED</span>
              </div>
            </div>

            {/* Subscribed active info card */}
            {currentUser.subscription && (
              <div className="bg-brand-success/5 border border-brand-success/20 rounded-2xl p-4 text-left space-y-2 text-xs">
                <span className="text-[9px] uppercase font-extrabold text-brand-success block tracking-widest">
                  Detail Paket Langganan Aktif
                </span>
                <div className="space-y-1.5 font-semibold text-brand-text-primary">
                  <div className="flex justify-between">
                    <span className="text-brand-text-secondary">Paket:</span>
                    <span className="capitalize">{currentUser.subscription.type} Pass</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text-secondary">Sisa Kuota Jam:</span>
                    <span className="text-brand-primary font-bold">{currentUser.subscription.quotaHours} Jam</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text-secondary">Voucher Kopi:</span>
                    <span className="text-brand-primary font-bold">{currentUser.subscription.coffeeVouchers}x Kopi Gratis</span>
                  </div>
                  <div className="flex justify-between text-[10px] pt-1 border-t border-brand-border">
                    <span className="text-brand-text-secondary">Berlaku s.d:</span>
                    <span className="text-brand-text-primary font-bold">{currentUser.subscription.activeUntil}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Menu options buttons */}
            <div className="pt-4 space-y-1.5 border-t border-brand-border">
              {[
                { id: 'edit', label: 'Edit Profil', icon: Settings },
                { id: 'password', label: 'Ganti Password', icon: Lock },
                { id: 'accounts', label: 'Daftar Akun Database', icon: User },
                { id: 'privacy', label: 'Privasi & Data', icon: Shield },
                { id: 'help', label: 'Pusat Bantuan', icon: HelpCircle }
              ].map((menu) => {
                const Icon = menu.icon;
                const isActive = activeMenu === menu.id;
                return (
                  <button
                    key={menu.id}
                    onClick={() => {
                      setActiveMenu(menu.id as any);
                      setFeedbackMsg(null);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-brand-primary/5 text-brand-primary font-bold'
                        : 'text-brand-text-secondary hover:bg-brand-bg hover:text-brand-text-primary'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{menu.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                );
              })}

              <button
                id="profile-logout-button"
                onClick={onLogout}
                className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center space-x-2.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar dari Akun (Logout)</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Active Menu Work Form (8 columns) */}
        <div className="lg:col-span-8 bg-brand-surface border border-brand-border rounded-2xl p-6 sm:p-8 shadow-xs">
          {/* Feedback alerts container */}
          {feedbackMsg && (
            <div
              className={`mb-6 p-4 rounded-xl text-xs flex items-center space-x-2.5 border ${
                feedbackMsg.type === 'success'
                  ? 'bg-[#EBFDF2] text-[#15803D] border-[#BCF0DA]'
                  : 'bg-red-50 text-red-700 border-red-100'
              }`}
            >
              {feedbackMsg.type === 'success' ? (
                <CheckCircle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle className="w-4 h-4 shrink-0 rotate-45 text-red-600" />
              )}
              <span className="font-semibold">{feedbackMsg.text}</span>
            </div>
          )}

          {/* EDIT PROFILE FORM */}
          {activeMenu === 'edit' && (
            <form onSubmit={handleSaveProfile} className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-brand-text-primary pb-3 border-b border-brand-border">
                Edit Informasi Profil
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary"
                    />
                    <User className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
                  </div>
                </div>

                {/* Email input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                    Alamat Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary"
                    />
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
                  </div>
                </div>

                {/* Phone input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                    Nomor Handphone (HP)
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary"
                    />
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
                  </div>
                </div>

                {/* Avatar URL input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                    Foto Avatar (URL Link)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={avatar}
                      onChange={(e) => setAvatar(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-xs font-semibold focus:outline-hidden focus:border-brand-primary"
                    />
                    <Settings className="absolute left-3 top-3 w-4 h-4 text-brand-text-secondary" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-brand-border flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-bold rounded-xl shadow-sm transition-all hover:scale-[1.01] cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          )}

          {/* CHANGE PASSWORD FORM */}
          {activeMenu === 'password' && (
            <form onSubmit={handleChangePasswordSubmit} className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-brand-text-primary pb-3 border-b border-brand-border">
                Ubah Kata Sandi Akun
              </h3>

              <div className="space-y-4 max-w-md">
                {/* Old password */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                    Kata Sandi Lama
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm focus:outline-hidden focus:border-brand-primary"
                    />
                    <Key className="absolute left-3 top-3.5 w-4 h-4 text-brand-text-secondary" />
                  </div>
                </div>

                {/* New password */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                    Kata Sandi Baru
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Min. 8 karakter"
                      className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm focus:outline-hidden focus:border-brand-primary"
                    />
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-brand-text-secondary" />
                  </div>
                </div>

                {/* Confirm password */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                    Konfirmasi Kata Sandi Baru
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ketik ulang kata sandi baru"
                      className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm focus:outline-hidden focus:border-brand-primary"
                    />
                    <Lock className="absolute left-3 top-3.5 w-4 h-4 text-brand-text-secondary" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-brand-border flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-bold rounded-xl shadow-sm transition-all hover:scale-[1.01] cursor-pointer"
                >
                  Ubah Sandi Sekarang
                </button>
              </div>
            </form>
          )}

          {/* PRIVACY INFO DETAILS */}
          {activeMenu === 'privacy' && (
            <div className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-brand-text-primary pb-3 border-b border-brand-border">
                Kebijakan Privasi & Enkripsi Data
              </h3>
              <p className="text-xs text-brand-text-secondary leading-relaxed">
                Di Work Well Indonesia, kami menempatkan perlindungan informasi pribadi dan kredensial Anda sebagai prioritas tertinggi. Semua transaksi pembayaran, ID QR check-in, dan data nomor telepon dienkripsi dengan standar industri TLS/AES-256.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 bg-brand-bg rounded-xl border border-brand-border text-xs">
                  <span className="font-bold text-brand-text-primary block mb-1">Enkripsi End-to-End</span>
                  <p className="text-brand-text-secondary">
                    Data transaksi Virtual Account dan E-Wallet diproses di bawah pengawasan regulasi Bank Indonesia dan penyedia gateway resmi. Kunci API tidak terekspos ke publik.
                  </p>
                </div>

                <div className="p-4 bg-brand-bg rounded-xl border border-brand-border text-xs">
                  <span className="font-bold text-brand-text-primary block mb-1">Penyimpanan Cache Aman</span>
                  <p className="text-brand-text-secondary">
                    Kredensial login Anda disimpan secara aman pada memori terenkripsi dan browser local-key, yang dapat langsung dihapus sepenuhnya saat Anda melakukan Logout.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* HELP CENTER DETAILS */}
          {activeMenu === 'help' && (
            <div className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-brand-text-primary pb-3 border-b border-brand-border">
                Pusat Bantuan Work Well
              </h3>
              <p className="text-xs text-brand-text-secondary">
                Butuh bantuan cepat atau panduan pemecahan masalah? Cari topik paling populer di bawah ini atau hubungi layanan pelanggan kami.
              </p>

              <div className="space-y-3 pt-2 text-xs text-brand-text-primary">
                {[
                  { q: 'Bagaimana cara check-in di coffee shop mitra?', a: 'Tunjukkan QR Code pemesanan aktif Anda pada tab "My Booking" kepada barista yang berjaga saat kedatangan. Barista akan memindai QR code tersebut untuk check-in.' },
                  { q: 'Apakah sewa ruangan termasuk minuman/kopi gratis?', a: 'Ya! Setiap reservasi di seluruh mitra Work Well sudah termasuk voucher minuman Signature Coffee gratis yang bisa Anda tukarkan langsung di tempat.' },
                  { q: 'Apakah saya bisa membatalkan pesanan yang sudah dibayar?', a: 'Pembatalan pesanan dapat dilakukan pada tab "My Booking" maksimal 1 jam sebelum jadwal kedatangan dimulai untuk mendapatkan pengembalian koin penuh.' },
                  { key: 'Bagaimana kecepatan Wi-Fi di ruangan?', a: 'Semua mitra kami wajib menyediakan koneksi Wi-Fi khusus dengan kecepatan minimal 50-100 Mbps demi menunjang produktivitas Anda tanpa kendala.' }
                ].map((faq, idx) => (
                  <div key={idx} className="p-4 bg-brand-bg border border-brand-border rounded-xl space-y-1">
                    <span className="font-bold text-brand-primary">Q: {faq.key}</span>
                    <p className="text-brand-text-secondary pl-4 pt-1 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DATABASE ACCOUNTS LIST (FULLY EDITABLE) */}
          {activeMenu === 'accounts' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-brand-border gap-4 animate-fade-in">
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-text-primary">
                    Daftar Akun Pengguna (Database)
                  </h3>
                  <p className="text-xs text-brand-text-secondary">
                    Kelola data akun terdaftar. Perubahan disinkronisasi langsung ke database lokal.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddingAccount(!isAddingAccount)}
                  className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  {isAddingAccount ? 'Batal Tambah' : '+ Tambah Akun'}
                </button>
              </div>

              {/* Add Account Form */}
              {isAddingAccount && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newAccName.trim() || !newAccEmail.trim() || !newAccPhone.trim()) {
                      alert('Semua kolom akun baru wajib diisi!');
                      return;
                    }
                    if (accounts.some(acc => acc.email.toLowerCase() === newAccEmail.toLowerCase())) {
                      alert('Email sudah digunakan oleh akun lain!');
                      return;
                    }
                    const newAcc: UserProfile = {
                      fullName: newAccName,
                      email: newAccEmail,
                      phone: newAccPhone,
                      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
                    };
                    onUpdateAccountList([...accounts, newAcc]);
                    setNewAccName('');
                    setNewAccEmail('');
                    setNewAccPhone('');
                    setIsAddingAccount(false);
                    alert('Akun baru berhasil didaftarkan!');
                  }}
                  className="p-4 bg-brand-bg rounded-xl border border-brand-border grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs animate-fade-in"
                >
                  <div className="space-y-1">
                    <label className="font-bold text-brand-text-secondary">Nama Lengkap</label>
                    <input
                      type="text"
                      placeholder="Contoh: Andi Pratama"
                      value={newAccName}
                      onChange={(e) => setNewAccName(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-surface border border-brand-border rounded-lg"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-brand-text-secondary">Email</label>
                    <input
                      type="email"
                      placeholder="Contoh: andi@gmail.com"
                      value={newAccEmail}
                      onChange={(e) => setNewAccEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-surface border border-brand-border rounded-lg"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-brand-text-secondary">Nomor Telepon</label>
                    <input
                      type="text"
                      placeholder="Contoh: +62 8..."
                      value={newAccPhone}
                      onChange={(e) => setNewAccPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-surface border border-brand-border rounded-lg"
                      required
                    />
                  </div>
                  <div className="sm:col-span-3 flex justify-end space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingAccount(false)}
                      className="px-4 py-1.5 border border-brand-border rounded-lg text-brand-text-secondary font-medium"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-1.5 bg-brand-primary text-white font-bold rounded-lg shadow-xs"
                    >
                      Simpan Akun
                    </button>
                  </div>
                </form>
              )}

              {/* Accounts List Table/Grid */}
              <div className="space-y-3">
                {accounts.map((acc) => {
                  const isEditing = editingAccountEmail === acc.email;
                  return (
                    <div
                      key={acc.email}
                      className="p-4 bg-brand-bg border border-brand-border rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs hover:border-brand-primary/20 transition-all animate-fade-in"
                    >
                      {isEditing ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!editAccName.trim() || !editAccPhone.trim()) {
                              alert('Kolom nama dan telepon tidak boleh kosong!');
                              return;
                            }
                            const updatedList = accounts.map((item) =>
                              item.email === acc.email
                                ? { ...item, fullName: editAccName, phone: editAccPhone, avatar: editAccAvatar }
                                : item
                            );
                            onUpdateAccountList(updatedList);
                            setEditingAccountEmail(null);
                            alert('Perubahan akun berhasil disimpan!');
                          }}
                          className="w-full grid grid-cols-1 sm:grid-cols-12 gap-3"
                        >
                          <div className="sm:col-span-4 space-y-1">
                            <label className="font-bold text-brand-text-secondary block">Nama Lengkap</label>
                            <input
                              type="text"
                              value={editAccName}
                              onChange={(e) => setEditAccName(e.target.value)}
                              className="w-full px-3 py-1.5 bg-brand-surface border border-brand-border rounded-lg"
                              required
                            />
                          </div>
                          <div className="sm:col-span-4 space-y-1">
                            <label className="font-bold text-brand-text-secondary block">Email (Read Only)</label>
                            <input
                              type="text"
                              value={acc.email}
                              className="w-full px-3 py-1.5 bg-brand-accent/10 border border-brand-border text-brand-text-secondary rounded-lg cursor-not-allowed"
                              disabled
                            />
                          </div>
                          <div className="sm:col-span-4 space-y-1">
                            <label className="font-bold text-brand-text-secondary block">Nomor Telepon</label>
                            <input
                              type="text"
                              value={editAccPhone}
                              onChange={(e) => setEditAccPhone(e.target.value)}
                              className="w-full px-3 py-1.5 bg-brand-surface border border-brand-border rounded-lg"
                              required
                            />
                          </div>
                          <div className="sm:col-span-12 flex justify-end space-x-2 pt-2">
                            <button
                              type="button"
                              onClick={() => setEditingAccountEmail(null)}
                              className="px-3 py-1.5 border border-brand-border rounded-lg text-brand-text-secondary font-medium"
                            >
                              Batal
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-1.5 bg-brand-primary text-white font-bold rounded-lg shadow-xs"
                            >
                              Simpan
                            </button>
                          </div>
                        </form>
                      ) : (
                        <>
                          <div className="flex items-center space-x-3">
                            <img
                              src={acc.avatar}
                              alt={acc.fullName}
                              className="w-10 h-10 rounded-full object-cover border border-brand-border shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <span className="font-bold text-brand-text-primary text-sm block">
                                {acc.fullName}
                              </span>
                              <div className="flex flex-wrap gap-x-3 gap-y-1 text-brand-text-secondary mt-0.5 font-medium">
                                <span>{acc.email}</span>
                                <span>•</span>
                                <span>{acc.phone}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingAccountEmail(acc.email);
                                setEditAccName(acc.fullName);
                                setEditAccPhone(acc.phone);
                                setEditAccAvatar(acc.avatar);
                              }}
                              className="px-3 py-1.5 border border-brand-primary/20 text-brand-primary font-bold hover:bg-brand-primary/5 rounded-lg transition-colors cursor-pointer"
                            >
                              Edit
                            </button>
                            {accounts.length > 1 && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm(`Apakah Anda yakin ingin menghapus akun ${acc.fullName}?`)) {
                                    const updated = accounts.filter(item => item.email !== acc.email);
                                    onUpdateAccountList(updated);
                                    alert('Akun berhasil dihapus dari database!');
                                  }
                                }}
                                className="px-2.5 py-1.5 border border-red-200 text-red-600 font-semibold hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                              >
                                Hapus
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
