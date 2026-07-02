/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Check, Calendar, Clock, Users, ArrowRight, ArrowLeft, Shield, Coffee } from 'lucide-react';
import { Workspace } from '../types';

interface BookingProps {
  workspace: Workspace | null;
  setCurrentPage: (page: string) => void;
  bookingForm: {
    date: string;
    startTime: string;
    durationHours: number;
    guestsCount: number;
    renterName: string;
  };
  setBookingForm: (form: {
    date: string;
    startTime: string;
    durationHours: number;
    guestsCount: number;
    renterName: string;
  }) => void;
  onProceedToPayment: () => void;
}

export default function Booking({
  workspace,
  setCurrentPage,
  bookingForm,
  setBookingForm,
  onProceedToPayment
}: BookingProps) {
  // Current active step state: 1 to 5
  const [activeStep, setActiveStep] = useState(1);

  if (!workspace) {
    return (
      <div className="pt-32 text-center max-w-md mx-auto space-y-4">
        <p className="text-sm text-brand-text-secondary">Tidak ada workspace yang dipilih untuk booking.</p>
        <button
          onClick={() => setCurrentPage('explore')}
          className="px-4 py-2 bg-brand-primary text-white text-xs font-semibold rounded-lg"
        >
          Kembali ke Explore
        </button>
      </div>
    );
  }

  // Quick values helper
  const handleUpdateField = (key: string, value: any) => {
    setBookingForm({
      ...bookingForm,
      [key]: value
    });
  };

  const stepsList = [
    { num: 1, label: 'Penyewa' },
    { num: 2, label: 'Tanggal' },
    { num: 3, label: 'Jam' },
    { num: 4, label: 'Durasi' },
    { num: 5, label: 'Kapasitas' },
    { num: 6, label: 'Ringkasan' }
  ];

  const handleNextStep = () => {
    if (activeStep === 1 && !bookingForm.renterName?.trim()) {
      alert('Silakan isi nama lengkap penyewa terlebih dahulu.');
      return;
    }
    if (activeStep < 6) {
      setActiveStep(activeStep + 1);
    } else {
      // Step 6: Proceed to Payment
      onProceedToPayment();
      setCurrentPage('payment');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
    } else {
      // Go back to details
      setCurrentPage('detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const subTotal = workspace.pricePerHour * bookingForm.durationHours;

  return (
    <div id="booking-stepper-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 animate-fade-in">
      {/* 1. Header & Stepper Progress Track */}
      <div className="mb-10 text-center space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-widest font-bold text-brand-primary block">
            Proses Pemesanan (Langkah {activeStep} dari 6)
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-text-primary tracking-tight">
            Konfigurasi Workspace Anda
          </h1>
        </div>

        {/* Horizontal Progress bar */}
        <div className="relative max-w-xl mx-auto pt-4">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-brand-border -translate-y-1/2 z-0"></div>
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-brand-primary -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${((activeStep - 1) / 5) * 100}%` }}
          ></div>

          <div className="relative flex justify-between z-10">
            {stepsList.map((step) => {
              const isCompleted = activeStep > step.num;
              const isActive = activeStep === step.num;
              return (
                <div key={step.num} className="flex flex-col items-center">
                  <button
                    onClick={() => {
                      if (step.num < activeStep || isCompleted) {
                        setActiveStep(step.num);
                      }
                    }}
                    disabled={step.num > activeStep}
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border cursor-pointer ${
                      isCompleted
                        ? 'bg-brand-primary border-brand-primary text-white shadow-sm'
                        : isActive
                        ? 'bg-brand-surface border-brand-primary text-brand-primary font-bold shadow-md scale-110'
                        : 'bg-brand-surface border-brand-border text-brand-text-secondary cursor-not-allowed'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4 stroke-[3px]" /> : step.num}
                  </button>
                  <span
                    className={`text-[10px] font-semibold tracking-wide mt-2 uppercase ${
                      isActive ? 'text-brand-primary font-bold' : 'text-brand-text-secondary'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Main Content Card */}
      <div className="bg-brand-surface border border-brand-border rounded-3xl p-6 sm:p-10 shadow-lg space-y-8">
        {/* STEP 1: NAMA PENYEWA */}
        {activeStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center space-x-3 pb-3 border-b border-brand-border">
              <Users className="w-5.5 h-5.5 text-brand-primary" />
              <h2 className="font-serif text-lg font-bold text-brand-text-primary">Langkah 1: Informasi Penyewa</h2>
            </div>
            <p className="text-xs text-brand-text-secondary">
              Masukkan nama lengkap penyewa yang akan menggunakan workspace di {workspace.coffeeShop}. Nama ini akan tercantum di Tiket Masuk (Check-In Pass) PDF Anda.
            </p>

            <div className="max-w-md mx-auto space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                Nama Lengkap Penyewa
              </label>
              <input
                id="renter-name-input"
                type="text"
                required
                value={bookingForm.renterName || ''}
                onChange={(e) => handleUpdateField('renterName', e.target.value)}
                placeholder="Masukkan nama lengkap penyewa..."
                className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold text-brand-text-primary focus:outline-hidden focus:border-brand-primary text-center"
              />
              {!bookingForm.renterName?.trim() && (
                <p className="text-[10px] text-amber-600 font-semibold text-center mt-1 animate-pulse">
                  * Nama penyewa wajib diisi sebelum melanjutkan.
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: PILIH TANGGAL */}
        {activeStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center space-x-3 pb-3 border-b border-brand-border">
              <Calendar className="w-5.5 h-5.5 text-brand-primary" />
              <h2 className="font-serif text-lg font-bold text-brand-text-primary">Langkah 2: Pilih Tanggal Sewa</h2>
            </div>
            <p className="text-xs text-brand-text-secondary">
              Pilih tanggal kedatangan Anda untuk menggunakan workspace di {workspace.coffeeShop}. Anda dapat memesan hingga 14 hari ke depan.
            </p>

            <div className="max-w-md mx-auto">
              <input
                type="date"
                value={bookingForm.date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => handleUpdateField('date', e.target.value)}
                className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold text-brand-text-primary focus:outline-hidden focus:border-brand-primary cursor-pointer text-center"
              />
            </div>
          </div>
        )}

        {/* STEP 3: PILIH JAM */}
        {activeStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center space-x-3 pb-3 border-b border-brand-border">
              <Clock className="w-5.5 h-5.5 text-brand-primary" />
              <h2 className="font-serif text-lg font-bold text-brand-text-primary">Langkah 3: Pilih Waktu Mulai</h2>
            </div>
            <p className="text-xs text-brand-text-secondary">
              Tentukan jam check-in kedatangan Anda. Jam operasional bermitra {workspace.coffeeShop} dimulai pukul {workspace.operatingHours} WIB.
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
              {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map((time) => {
                const isSelected = bookingForm.startTime === time;
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handleUpdateField('startTime', time)}
                    className={`py-3.5 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer ${
                      isSelected
                        ? 'border-brand-primary bg-brand-primary text-white shadow-md'
                        : 'border-brand-border text-brand-text-primary hover:bg-brand-bg'
                    }`}
                  >
                    {time} WIB
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: PILIH DURASI */}
        {activeStep === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center space-x-3 pb-3 border-b border-brand-border">
              <Clock className="w-5.5 h-5.5 text-brand-primary" />
              <h2 className="font-serif text-lg font-bold text-brand-text-primary">Langkah 4: Tentukan Durasi</h2>
            </div>
            <p className="text-xs text-brand-text-secondary">
              Pilih berapa lama Anda ingin memesan ruangan. Nikmati kebebasan untuk menambah jam sewa di tempat jika dibutuhkan.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg mx-auto">
              {[1, 2, 4, 8].map((hours) => {
                const isSelected = bookingForm.durationHours === hours;
                return (
                  <button
                    key={hours}
                    type="button"
                    onClick={() => handleUpdateField('durationHours', hours)}
                    className={`p-5 rounded-2xl border flex flex-col items-center justify-center space-y-1 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-extrabold shadow-sm'
                        : 'border-brand-border text-brand-text-primary hover:bg-brand-bg'
                    }`}
                  >
                    <span className="text-xl font-bold">{hours} Jam</span>
                    <span className="text-[10px] text-brand-text-secondary uppercase tracking-wider font-semibold">
                      {hours === 1 ? 'Solo Session' : hours === 2 ? 'Fokus Cepat' : hours === 4 ? 'Setengah Hari' : 'Satu Hari Penuh'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: JUMLAH ORANG */}
        {activeStep === 5 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center space-x-3 pb-3 border-b border-brand-border">
              <Users className="w-5.5 h-5.5 text-brand-primary" />
              <h2 className="font-serif text-lg font-bold text-brand-text-primary">Langkah 5: Tentukan Jumlah Orang</h2>
            </div>
            <p className="text-xs text-brand-text-secondary">
              Kapasitas maksimal ruangan ini adalah {workspace.capacity} orang. Fasilitas tempat duduk dan stopkontak disesuaikan dengan kuota Anda.
            </p>

            <div className="flex items-center justify-center space-x-4 max-w-xs mx-auto">
              <button
                type="button"
                onClick={() => handleUpdateField('guestsCount', Math.max(1, bookingForm.guestsCount - 1))}
                className="w-12 h-12 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-xl font-bold hover:bg-brand-accent/20 cursor-pointer"
              >
                -
              </button>
              <div className="flex flex-col items-center text-center px-6">
                <span className="text-3xl font-extrabold text-brand-primary font-sans">
                  {bookingForm.guestsCount}
                </span>
                <span className="text-[10px] text-brand-text-secondary uppercase tracking-widest font-bold mt-1">
                  Orang / Tamu
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleUpdateField('guestsCount', Math.min(workspace.capacity, bookingForm.guestsCount + 1))}
                className="w-12 h-12 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-xl font-bold hover:bg-brand-accent/20 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: RINGKASAN PESANAN */}
        {activeStep === 6 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center space-x-3 pb-3 border-b border-brand-border">
              <Check className="w-5.5 h-5.5 text-brand-primary" />
              <h2 className="font-serif text-lg font-bold text-brand-text-primary">Langkah 6: Ringkasan Pesanan</h2>
            </div>

            {/* Split Summary Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Workspace details preview */}
              <div className="space-y-4">
                <div className="relative aspect-[16/10] bg-gray-100 rounded-xl overflow-hidden border border-brand-border">
                  <img src={workspace.images[0]} alt={workspace.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-primary block leading-none">
                    {workspace.coffeeShop}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-brand-text-primary mt-1">{workspace.name}</h3>
                  <p className="text-xs text-brand-text-secondary flex items-center mt-1">
                    <Check className="w-4 h-4 text-brand-success mr-1 shrink-0" />
                    <span>Mitra Workspace Terverifikasi</span>
                  </p>
                </div>
              </div>

              {/* Booking configuration summary */}
              <div className="bg-brand-bg rounded-2xl p-6 border border-brand-border space-y-4 text-xs">
                <h4 className="font-serif text-sm font-bold text-brand-text-primary uppercase tracking-wider pb-2 border-b border-brand-border">
                  Detail Kunjungan
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <span className="text-brand-text-secondary uppercase tracking-wider text-[10px] block font-semibold">
                      Nama Penyewa
                    </span>
                    <span className="text-brand-text-primary text-sm font-bold mt-0.5 block truncate">
                      {bookingForm.renterName}
                    </span>
                  </div>

                  <div>
                    <span className="text-brand-text-secondary uppercase tracking-wider text-[10px] block font-semibold">
                      Tanggal Kedatangan
                    </span>
                    <span className="text-brand-text-primary text-sm font-bold mt-0.5 block">
                      {new Date(bookingForm.date).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>

                  <div>
                    <span className="text-brand-text-secondary uppercase tracking-wider text-[10px] block font-semibold">
                      Waktu Kedatangan
                    </span>
                    <span className="text-brand-text-primary text-sm font-bold mt-0.5 block">
                      {bookingForm.startTime} WIB
                    </span>
                  </div>

                  <div>
                    <span className="text-brand-text-secondary uppercase tracking-wider text-[10px] block font-semibold">
                      Durasi Sewa
                    </span>
                    <span className="text-brand-text-primary text-sm font-bold mt-0.5 block">
                      {bookingForm.durationHours} Jam
                    </span>
                  </div>

                  <div>
                    <span className="text-brand-text-secondary uppercase tracking-wider text-[10px] block font-semibold">
                      Kapasitas Terpesan
                    </span>
                    <span className="text-brand-text-primary text-sm font-bold mt-0.5 block">
                      {bookingForm.guestsCount} Orang
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-brand-border space-y-2">
                  <div className="flex justify-between font-semibold">
                    <span className="text-brand-text-secondary">Tarif Sewa Pokok</span>
                    <span>{formatPrice(workspace.pricePerHour)} / jam</span>
                  </div>
                  <div className="flex justify-between font-bold text-brand-text-primary text-sm pt-1">
                    <span>Total Tagihan</span>
                    <span className="text-brand-primary text-base font-extrabold">{formatPrice(subTotal)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Navigation Controls Bar */}
        <div className="pt-6 border-t border-brand-border flex items-center justify-between">
          <button
            onClick={handlePrevStep}
            className="px-5 py-2.5 border border-brand-border hover:bg-brand-bg rounded-xl text-xs font-semibold text-brand-text-secondary flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{activeStep === 1 ? 'Detail Workspace' : 'Sebelumnya'}</span>
          </button>

          <button
            id="stepper-continue-btn"
            onClick={handleNextStep}
            className="px-6 py-3 bg-brand-primary hover:bg-brand-primary/95 hover:scale-[1.02] text-white text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-all shadow-sm hover:shadow-md cursor-pointer"
          >
            <span>{activeStep === 6 ? 'Lanjut ke Pembayaran' : 'Lanjut Langkah Berikutnya'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
