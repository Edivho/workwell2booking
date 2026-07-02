/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Sparkles, Compass, Star, ChevronRight, Check, Zap, Coffee, X, ShieldCheck } from 'lucide-react';
import { Workspace, UserProfile } from '../types';
import { WORKSPACES } from '../data/workspaces';
import WorkspaceCard from '../components/WorkspaceCard';

interface HomeProps {
  setCurrentPage: (page: string) => void;
  setSelectedWorkspace: (workspace: Workspace) => void;
  setSearchFilters: (filters: { city: string; date: string; guests: number }) => void;
  workspaces: Workspace[];
  currentUser?: UserProfile | null;
  onUpdateProfile?: (updatedProfile: UserProfile) => void;
}

export default function Home({
  setCurrentPage,
  setSelectedWorkspace,
  setSearchFilters,
  workspaces,
  currentUser,
  onUpdateProfile
}: HomeProps) {
  const [cityInput, setCityInput] = useState('');
  const [dateInput, setDateInput] = useState(new Date().toISOString().split('T')[0]);
  const [guestsInput, setGuestsInput] = useState(1);

  // Interactive subscription purchase states
  const [buyingSub, setBuyingSub] = useState<'weekly' | 'monthly' | null>(null);
  const [subPaymentMethod, setSubPaymentMethod] = useState<'qris' | 'bank_transfer' | 'e_wallet'>('qris');
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'success'>('form');

  const handleInitiateSub = (type: 'weekly' | 'monthly') => {
    if (!currentUser) {
      alert('Silakan masuk (login) terlebih dahulu untuk membeli paket langganan.');
      setCurrentPage('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setBuyingSub(type);
    setCheckoutStep('form');
  };

  const handleCompleteSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    // Calculate dates
    const today = new Date();
    const durationDays = buyingSub === 'weekly' ? 7 : 30;
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + durationDays);
    const activeUntilStr = futureDate.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const updatedUser: UserProfile = {
      ...currentUser,
      subscription: {
        type: buyingSub!,
        activeUntil: activeUntilStr,
        quotaHours: buyingSub === 'weekly' ? 15 : 65,
        coffeeVouchers: buyingSub === 'weekly' ? 5 : 20
      }
    };

    if (onUpdateProfile) {
      onUpdateProfile(updatedUser);
    }
    
    setCheckoutStep('success');
  };

  // Filter workspaces by category
  const featuredWorkspaces = workspaces.filter((ws) => ws.category === 'featured');
  const nearbyWorkspaces = workspaces.filter((ws) => ws.category === 'nearby');
  const promoWorkspaces = workspaces.filter((ws) => ws.category === 'promo');
  const popularWorkspaces = workspaces.filter((ws) => ws.category === 'popular');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilters({
      city: cityInput,
      date: dateInput,
      guests: guestsInput,
    });
    setCurrentPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectWorkspace = (ws: Workspace) => {
    setSelectedWorkspace(ws);
    setCurrentPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickExplore = (city: string) => {
    setSearchFilters({
      city,
      date: dateInput,
      guests: guestsInput,
    });
    setCurrentPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-page" className="relative pt-20 animate-fade-in">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-brand-bg py-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(#810b38_0.05rem,transparent_0.05rem)] [background-size:1.5rem_1.5rem] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-primary/5 border border-brand-primary/10 px-4 py-1.5 rounded-full text-xs font-semibold text-brand-primary uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium co-working spaces di Indonesia</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-text-primary leading-tight">
              Temukan Workspace Nyaman <br />
              <span className="text-brand-primary">untuk Produktivitas Anda</span>
            </h1>

            <p className="text-base sm:text-lg text-brand-text-secondary font-medium max-w-2xl mx-auto">
              Bekerja, rapat, dan berkolaborasi di ruang kerja berstandar tinggi yang bermitra dengan berbagai coffee shop premium dan hotel lounge di kota Anda.
            </p>
          </div>

          {/* Airbnb-style Search Capsule Form */}
          <div className="mt-12 max-w-4xl mx-auto bg-brand-surface p-4 sm:p-5 rounded-3xl shadow-xl border border-brand-border">
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
              {/* Location Input */}
              <div className="relative flex flex-col px-3 py-2 border-r border-brand-border last:border-r-0 sm:border-b-0 border-b pb-4 sm:pb-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-brand-primary" />
                  <span>Lokasi</span>
                </label>
                <select
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-brand-text-primary focus:outline-hidden"
                >
                  <option value="">Semua Lokasi</option>
                  <option value="Jakarta Selatan">Jakarta Selatan</option>
                  <option value="Jakarta Pusat">Jakarta Pusat</option>
                  <option value="Bandung">Bandung</option>
                  <option value="Bali">Bali</option>
                  <option value="Surabaya">Surabaya</option>
                </select>
              </div>

              {/* Date Input */}
              <div className="relative flex flex-col px-3 py-2 border-r border-brand-border last:border-r-0 sm:border-b-0 border-b pb-4 sm:pb-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary flex items-center space-x-1">
                  <Calendar className="w-3 h-3 text-brand-primary" />
                  <span>Tanggal</span>
                </label>
                <input
                  type="date"
                  value={dateInput}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDateInput(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-brand-text-primary focus:outline-hidden cursor-pointer"
                />
              </div>

              {/* Guests Count Input */}
              <div className="relative flex flex-col px-3 py-2 border-r border-brand-border last:border-r-0 sm:border-b-0 border-b pb-4 sm:pb-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary flex items-center space-x-1">
                  <Users className="w-3 h-3 text-brand-primary" />
                  <span>Kapasitas</span>
                </label>
                <select
                  value={guestsInput}
                  onChange={(e) => setGuestsInput(Number(e.target.value))}
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-brand-text-primary focus:outline-hidden"
                >
                  <option value="1">1 Orang (Solo)</option>
                  <option value="2">2 - 4 Orang</option>
                  <option value="5">5 - 8 Orang</option>
                  <option value="10">Hingga 15 Orang</option>
                </select>
              </div>

              {/* Search Button Container */}
              <div className="flex justify-center sm:justify-end px-3">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-4 bg-brand-primary hover:bg-brand-primary/95 text-white font-semibold text-sm rounded-2xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Cari Ruangan</span>
                </button>
              </div>
            </form>
          </div>

          {/* Quick Search Chips */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-3 text-xs font-medium">
            <span className="text-brand-text-secondary">Pencarian Populer:</span>
            {['Jakarta Selatan', 'Bandung', 'Bali', 'Surabaya'].map((city) => (
              <button
                key={city}
                onClick={() => handleQuickExplore(city)}
                className="px-3.5 py-1.5 bg-brand-surface hover:bg-brand-primary/5 text-brand-text-primary border border-brand-border hover:border-brand-primary/30 rounded-full transition-all cursor-pointer"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Platform Value Proposition Row */}
      <section className="bg-brand-surface py-12 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-brand-text-primary">Kemitraan Premium</h3>
                <p className="text-xs text-brand-text-secondary mt-1 leading-relaxed">
                  Semua lokasi bermitra dengan coffee shop & lounge terpilih yang memiliki atmosfer elegan dan fasilitas handal.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-brand-text-primary">Pemesanan Instan</h3>
                <p className="text-xs text-brand-text-secondary mt-1 leading-relaxed">
                  Pesan workspace impian Anda dalam waktu kurang dari 1 menit dengan jaminan ketersediaan instan di lokasi.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary shrink-0">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-brand-text-primary">Fasilitas Penunjang</h3>
                <p className="text-xs text-brand-text-secondary mt-1 leading-relaxed">
                  Nikmati Wi-Fi berkecepatan tinggi, stopkontak melimpah, dan voucher kopi gratis yang termasuk dalam setiap pemesanan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Workspaces Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest font-bold text-brand-primary">Unggulan Bulan Ini</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text-primary">Featured Workspace</h2>
          </div>
          <button
            onClick={() => {
              setSearchFilters({ city: '', date: dateInput, guests: 1 });
              setCurrentPage('explore');
            }}
            className="text-xs font-semibold text-brand-primary flex items-center space-x-1 group hover:underline cursor-pointer"
          >
            <span>Lihat Semua</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredWorkspaces.slice(0, 4).map((workspace) => (
            <div key={workspace.id}>
              <WorkspaceCard workspace={workspace} onSelect={handleSelectWorkspace} />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Promo Workspaces Row (Dynamic Card Highlights) */}
      <section className="bg-brand-secondary/5 py-16 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-brand-primary">Spesial Penawaran</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text-primary">Promo Terbatas</h2>
            </div>
            <button
              onClick={() => {
                setSearchFilters({ city: '', date: dateInput, guests: 1 });
                setCurrentPage('explore');
              }}
              className="text-xs font-semibold text-brand-primary flex items-center space-x-1 group hover:underline cursor-pointer"
            >
              <span>Temukan Promo</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {promoWorkspaces.map((workspace) => (
              <div key={workspace.id}>
                <WorkspaceCard workspace={workspace} onSelect={handleSelectWorkspace} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Popular & Nearby Workspace Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Popular Section */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-brand-primary">Paling Diminati</span>
              <h2 className="font-serif text-2xl font-bold text-brand-text-primary">Popular Workspace</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {popularWorkspaces.slice(0, 2).map((workspace) => (
                <div key={workspace.id}>
                  <WorkspaceCard workspace={workspace} onSelect={handleSelectWorkspace} />
                </div>
              ))}
            </div>
          </div>

          {/* Nearby Section */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-brand-primary">Rekomendasi Terdekat</span>
              <h2 className="font-serif text-2xl font-bold text-brand-text-primary">Nearby Workspace</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {nearbyWorkspaces.slice(0, 2).map((workspace) => (
                <div key={workspace.id}>
                  <WorkspaceCard workspace={workspace} onSelect={handleSelectWorkspace} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 SUBSCRIPTION PACKAGES SECTION (Simple & Clear Display) */}
      <section id="subscription-section" className="bg-brand-bg py-20 border-t border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-1.5 bg-brand-primary/5 border border-brand-primary/10 px-3.5 py-1.5 rounded-full text-[10px] font-bold text-brand-primary uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5 text-brand-primary animate-pulse" />
              <span>Paket Hemat Langganan</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-text-primary tracking-tight">
              Sewa Lebih Praktis & Hemat Berlangganan
            </h2>
            <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed max-w-lg mx-auto">
              Solusi cerdas bagi remote worker, freelancer, dan tim produktif. Hemat anggaran harian Anda dengan paket mingguan dan bulanan kami.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
            {/* 1. WEEKLY PASS */}
            <div className="bg-brand-surface border border-brand-border hover:border-brand-accent rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-md hover:-translate-y-1 relative overflow-hidden group">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="px-2.5 py-1 bg-brand-primary/5 text-brand-primary rounded-full text-[9px] font-extrabold uppercase tracking-widest">
                      Rekomendasi Freelancer
                    </span>
                    <h3 className="font-serif text-xl font-bold text-brand-text-primary mt-3">
                      Weekly Pass (Mingguan)
                    </h3>
                  </div>
                  <Calendar className="w-8 h-8 text-brand-primary opacity-20 group-hover:opacity-40 transition-opacity" />
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-sm font-semibold text-brand-text-secondary">Rp</span>
                  <span className="text-3xl font-extrabold text-brand-text-primary tracking-tight">249.000</span>
                  <span className="text-xs font-semibold text-brand-text-secondary">/ minggu</span>
                </div>

                <p className="text-xs text-brand-text-secondary leading-relaxed">
                  Sempurna untuk fokus menyelesaikan proyek jangka pendek dengan jaminan meja kerja nyaman setiap harinya.
                </p>

                {/* Benefits */}
                <div className="space-y-3 pt-2">
                  {[
                    'Akses fleksibel ke seluruh mitra kafe Work Well',
                    'Kuota sewa workspace harian 15 Jam / minggu',
                    'Gratis voucher 5x Signature Coffee pilihamu',
                    'Prioritas Wi-Fi Berkecepatan Tinggi khusus member',
                    'Gratis reschedule jadwal sewa tanpa biaya tambahan'
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs text-brand-text-primary font-medium">
                      <Check className="w-4 h-4 text-brand-success shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                {currentUser?.subscription?.type === 'weekly' ? (
                  <div className="w-full py-3.5 bg-brand-success/10 border border-brand-success/20 text-brand-success font-extrabold text-xs rounded-2xl text-center">
                    ✓ Paket Mingguan Aktif s.d {currentUser.subscription.activeUntil}
                  </div>
                ) : currentUser?.subscription?.type === 'monthly' ? (
                  <button
                    disabled
                    className="w-full py-3.5 bg-brand-bg text-brand-text-secondary/50 border border-brand-border font-bold text-xs rounded-2xl cursor-not-allowed text-center"
                  >
                    Paket Bulanan Sedang Aktif
                  </button>
                ) : (
                  <button
                    onClick={() => handleInitiateSub('weekly')}
                    className="w-full py-3.5 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-xs rounded-2xl shadow-xs transition-all hover:scale-101 cursor-pointer text-center block"
                  >
                    Beli Paket Mingguan
                  </button>
                )}
              </div>
            </div>

            {/* 2. MONTHLY PASS */}
            <div className="bg-brand-secondary text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-xl hover:-translate-y-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-bl-full pointer-events-none"></div>

              <div className="space-y-6 relative">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="px-2.5 py-1 bg-brand-primary text-white rounded-full text-[9px] font-extrabold uppercase tracking-widest">
                      Paling Hemat & Populer
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white mt-3">
                      Monthly Pass (Bulanan)
                    </h3>
                  </div>
                  <Zap className="w-8 h-8 text-brand-primary opacity-30 group-hover:opacity-50 transition-opacity animate-pulse" />
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-sm font-semibold text-brand-accent">Rp</span>
                  <span className="text-3xl font-extrabold text-white tracking-tight">799.000</span>
                  <span className="text-xs font-semibold text-brand-accent">/ bulan</span>
                </div>

                <p className="text-xs text-brand-accent/90 leading-relaxed">
                  Hemat hingga 40% dibanding pesan harian. Sangat ideal untuk WFH remote workers, desainer, dan penulis aktif.
                </p>

                {/* Benefits */}
                <div className="space-y-3 pt-2">
                  {[
                    'Akses fleksibel ke seluruh mitra kafe Work Well',
                    'Kuota sewa workspace harian 65 Jam / bulan',
                    'Gratis voucher 20x Signature Coffee pilihanmu',
                    'Prioritas Wi-Fi Berkecepatan Tinggi khusus member',
                    'Bebas atur ulang & reschedule kapan pun',
                    'Voucher diskon 20% menu makanan di seluruh kafe mitra'
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs text-brand-bg font-medium">
                      <Check className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 relative">
                {currentUser?.subscription?.type === 'monthly' ? (
                  <div className="w-full py-3.5 bg-brand-success/20 border border-brand-success/40 text-white font-extrabold text-xs rounded-2xl text-center">
                    ✓ Paket Bulanan Aktif s.d {currentUser.subscription.activeUntil}
                  </div>
                ) : currentUser?.subscription?.type === 'weekly' ? (
                  <button
                    disabled
                    className="w-full py-3.5 bg-brand-secondary text-brand-accent/30 border border-brand-primary/10 font-bold text-xs rounded-2xl cursor-not-allowed text-center"
                  >
                    Paket Mingguan Sedang Aktif
                  </button>
                ) : (
                  <button
                    onClick={() => handleInitiateSub('monthly')}
                    className="w-full py-3.5 bg-brand-primary hover:bg-white hover:text-brand-secondary text-white font-bold text-xs rounded-2xl shadow-md transition-all hover:scale-101 cursor-pointer text-center block"
                  >
                    Beli Paket Bulanan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHECKOUT MODAL UNTUK LANGGANAN */}
      {buyingSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in">
          <div className="bg-brand-surface border border-brand-border rounded-3xl max-w-md w-full shadow-2xl p-6 sm:p-8 relative space-y-6">
            
            {/* Close Button */}
            <button
              onClick={() => setBuyingSub(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-brand-bg text-brand-text-secondary hover:text-brand-text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {checkoutStep === 'form' ? (
              <form onSubmit={handleCompleteSub} className="space-y-5 text-xs">
                <div>
                  <span className="text-[9px] uppercase tracking-widest font-extrabold text-brand-primary block">
                    Metode Pembayaran Aman
                  </span>
                  <h3 className="font-serif text-lg font-bold text-brand-text-primary mt-1">
                    Konfirmasi Pembelian Langganan
                  </h3>
                  <p className="text-brand-text-secondary mt-0.5">
                    Harap tinjau detail paket keanggotaan Anda di bawah ini sebelum melanjutkan.
                  </p>
                </div>

                {/* Package Card Summary */}
                <div className="p-4 bg-brand-bg rounded-2xl border border-brand-border space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-brand-text-primary text-sm">
                      {buyingSub === 'weekly' ? 'Weekly Pass (Mingguan)' : 'Monthly Pass (Bulanan)'}
                    </span>
                    <span className="font-extrabold text-brand-primary text-sm">
                      {buyingSub === 'weekly' ? 'Rp 249.000' : 'Rp 799.000'}
                    </span>
                  </div>
                  <div className="text-[10px] text-brand-text-secondary space-y-1 font-semibold">
                    <p>• Kuota kerja: {buyingSub === 'weekly' ? '15 jam sewa' : '65 jam sewa'}</p>
                    <p>• Free drink: {buyingSub === 'weekly' ? '5 cangkir kopi gratis' : '20 cangkir kopi gratis'}</p>
                  </div>
                </div>

                {/* User Info (Read Only for safety) */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-brand-text-secondary block">
                      Nama Anggota (Account Name)
                    </label>
                    <input
                      type="text"
                      disabled
                      value={currentUser?.fullName || ''}
                      className="w-full px-3.5 py-2.5 bg-brand-bg/50 border border-brand-border text-brand-text-secondary font-semibold rounded-xl cursor-not-allowed"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-brand-text-secondary block">
                      Alamat Email Terdaftar
                    </label>
                    <input
                      type="text"
                      disabled
                      value={currentUser?.email || ''}
                      className="w-full px-3.5 py-2.5 bg-brand-bg/50 border border-brand-border text-brand-text-secondary font-semibold rounded-xl cursor-not-allowed"
                    />
                  </div>

                  {/* Payment selection */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-brand-text-secondary block">
                      Pilih Metode Pembayaran
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'qris', name: 'QRIS' },
                        { id: 'bank_transfer', name: 'Transfer' },
                        { id: 'e_wallet', name: 'E-Wallet' }
                      ].map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSubPaymentMethod(method.id as any)}
                          className={`py-2 px-1 rounded-xl text-center border font-bold text-[10px] transition-all cursor-pointer ${
                            subPaymentMethod === method.id
                              ? 'bg-brand-primary text-white border-brand-primary'
                              : 'bg-brand-surface text-brand-text-secondary border-brand-border hover:border-brand-accent'
                          }`}
                        >
                          {method.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Agree terms */}
                <p className="text-[10px] text-brand-text-secondary text-center leading-relaxed">
                  Dengan mengklik tombol di bawah, Anda menyetujui Ketentuan Penggunaan dan Kebijakan Privasi dari keanggotaan digital Work Well.
                </p>

                {/* Purchase Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-xs rounded-2xl shadow-md transition-all hover:scale-101 cursor-pointer"
                >
                  Bayar & Aktifkan Paket
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-brand-success/10 text-brand-success rounded-full flex items-center justify-center mx-auto border border-brand-success/25">
                  <ShieldCheck className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-widest font-extrabold text-brand-success block">
                    Transaksi Sukses
                  </span>
                  <h3 className="font-serif text-xl font-bold text-brand-text-primary">
                    Selamat! Langganan Anda Telah Aktif
                  </h3>
                  <p className="text-xs text-brand-text-secondary leading-relaxed max-w-sm mx-auto">
                    Keanggotaan <strong className="text-brand-text-primary capitalize">{buyingSub} Pass</strong> berhasil dihubungkan ke email Anda. Kuota jam sewa dan voucher kopi gratis Anda sudah diperbarui otomatis.
                  </p>
                </div>

                {/* Profile reference info card */}
                <div className="p-4 bg-brand-bg rounded-2xl border border-brand-border text-left space-y-1.5 text-xs font-semibold max-w-xs mx-auto">
                  <div className="flex justify-between text-brand-text-secondary">
                    <span>Sisa Kuota:</span>
                    <span className="text-brand-primary">{buyingSub === 'weekly' ? '15 Jam' : '65 Jam'}</span>
                  </div>
                  <div className="flex justify-between text-brand-text-secondary">
                    <span>Voucher Kopi:</span>
                    <span className="text-brand-primary">{buyingSub === 'weekly' ? '5x' : '20x'} Kopi</span>
                  </div>
                  <div className="flex justify-between text-brand-text-secondary">
                    <span>Email Akun:</span>
                    <span className="text-brand-text-primary text-[10px]">{currentUser?.email}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setBuyingSub(null);
                      setCurrentPage('profile');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-xs rounded-2xl shadow-xs transition-all cursor-pointer"
                  >
                    Lihat Paket di Profil Saya
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. Testimonial & Call-To-Action Card banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-brand-secondary text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(#810b38_0.1rem,transparent_0.1rem)] [background-size:2rem_2rem] opacity-10"></div>
          <div className="space-y-4 max-w-xl relative">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Siap Bekerja dengan Lebih Tenang & Fokus?
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Bergabunglah dengan ribuan profesional, freelancer, dan tim inovator di Indonesia yang mempercayakan kebutuhan workspace harian mereka bersama Work Well.
            </p>
          </div>
          <div className="relative shrink-0">
            <button
              onClick={() => {
                setSearchFilters({ city: '', date: dateInput, guests: 1 });
                setCurrentPage('explore');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-brand-primary hover:bg-brand-primary/95 text-white font-semibold rounded-2xl shadow-md transition-all hover:scale-[1.02] cursor-pointer"
            >
              Cari Workspace Sekarang
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
