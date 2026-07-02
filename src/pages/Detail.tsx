/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Star, MapPin, Clock, Users, Coffee, Sparkles, Check, ArrowLeft, Calendar, ShieldCheck, Edit, Link, X, CheckSquare } from 'lucide-react';
import { Workspace } from '../types';

interface DetailProps {
  workspace: Workspace | null;
  setCurrentPage: (page: string) => void;
  onInitiateBooking: (bookingDetails: {
    date: string;
    startTime: string;
    durationHours: number;
    guestsCount: number;
  }) => void;
  onUpdateWorkspace?: (updatedWorkspace: Workspace) => void;
}

export default function Detail({ workspace, setCurrentPage, onInitiateBooking, onUpdateWorkspace }: DetailProps) {
  if (!workspace) {
    return (
      <div className="pt-32 text-center max-w-md mx-auto space-y-4">
        <p className="text-sm text-brand-text-secondary">Tidak ada workspace yang dipilih.</p>
        <button
          onClick={() => setCurrentPage('explore')}
          className="px-4 py-2 bg-brand-primary text-white text-xs font-semibold rounded-lg"
        >
          Kembali ke Explore
        </button>
      </div>
    );
  }

  // Active gallery image state
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Default booking widget states
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [bookingTime, setBookingTime] = useState('09:00');
  const [bookingDuration, setBookingDuration] = useState(2);
  const [bookingGuests, setBookingGuests] = useState(1);

  // Edit Partner Form States
  const [isEditingPartner, setIsEditingPartner] = useState(false);
  const [editCoffeeShop, setEditCoffeeShop] = useState(workspace.coffeeShop);
  const [editName, setEditName] = useState(workspace.name);
  const [editLogo, setEditLogo] = useState(workspace.logo || '');
  const [editPrice, setEditPrice] = useState(workspace.pricePerHour);

  const presetLogos = [
    { name: 'Coffee Leaf Green', url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Espresso Cup Warm', url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Mocha Dream Orange', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Roastery Kettle Brew', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Forest Wood Cozy', url: 'https://images.unsplash.com/photo-1447078806655-40579c2520d6?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Modern B&W Cup', url: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Blue Door Cafe', url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Gold Premium Craft', url: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=120&h=120&q=80' }
  ];

  const handleSavePartnerChanges = (e: FormEvent) => {
    e.preventDefault();
    if (!editCoffeeShop || !editName || !editPrice) return;

    const updated: Workspace = {
      ...workspace,
      coffeeShop: editCoffeeShop,
      name: editName,
      logo: editLogo,
      pricePerHour: editPrice
    };

    if (onUpdateWorkspace) {
      onUpdateWorkspace(updated);
    }
    setIsEditingPartner(false);
  };

  const totalPrice = workspace.pricePerHour * bookingDuration;

  const handleBookNow = () => {
    onInitiateBooking({
      date: bookingDate,
      startTime: bookingTime,
      durationHours: bookingDuration,
      guestsCount: bookingGuests
    });
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div id="detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 animate-fade-in">
      {/* Back Button */}
      <button
        onClick={() => {
          setCurrentPage('explore');
          window.scrollTo({ top: 0 });
        }}
        className="mb-6 flex items-center space-x-2 text-xs font-semibold text-brand-text-secondary hover:text-brand-primary transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Pencarian</span>
      </button>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT COLUMN: Gallery & Info Description (7 columns) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Gallery View */}
          <div className="space-y-4">
            {/* Big Main Image */}
            <div className="relative aspect-[16/10] bg-gray-100 rounded-2xl overflow-hidden border border-brand-border shadow-xs">
              <img
                src={workspace.images[activeImageIdx]}
                alt={workspace.name}
                className="w-full h-full object-cover transition-all duration-300"
                referrerPolicy="no-referrer"
              />
              {workspace.promoText && (
                <div className="absolute top-4 left-4 z-10 flex items-center space-x-1 px-3.5 py-1.5 bg-brand-primary text-white text-xs font-semibold tracking-wider uppercase rounded-full shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{workspace.promoText}</span>
                </div>
              )}
            </div>

            {/* Thumbnail previews below */}
            <div className="grid grid-cols-3 gap-3">
              {workspace.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIdx === idx ? 'border-brand-primary scale-98 shadow-xs' : 'border-brand-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt={`${workspace.name} Preview ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Content Section */}
          <div className="bg-brand-surface p-8 rounded-2xl border border-brand-border space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                {workspace.logo && (
                  <img
                    src={workspace.logo}
                    alt={workspace.coffeeShop}
                    className="w-8 h-8 rounded-full object-cover border border-brand-border shrink-0 shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                )}
                <span className="text-[11px] uppercase tracking-widest font-bold text-brand-primary bg-brand-primary/5 px-3.5 py-1 rounded-full">
                  Kemitraan Resmi: {workspace.coffeeShop}
                </span>

                <button
                  id="edit-partner-btn"
                  onClick={() => {
                    setEditCoffeeShop(workspace.coffeeShop);
                    setEditLogo(workspace.logo || '');
                    setEditName(workspace.name);
                    setEditPrice(workspace.pricePerHour);
                    setIsEditingPartner(true);
                  }}
                  className="text-[11px] font-bold text-brand-primary bg-brand-primary/5 hover:bg-brand-primary/10 transition-colors px-3 py-1 rounded-full cursor-pointer flex items-center space-x-1 border border-brand-border"
                >
                  <Edit className="w-3 h-3 text-brand-primary" />
                  <span>Ubah Logo & Info Mitra</span>
                </button>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text-primary tracking-tight">
                {workspace.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-brand-text-secondary pt-1">
                <div className="flex items-center space-x-1 text-amber-500 font-semibold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{workspace.rating} ({workspace.reviewsCount} reviews)</span>
                </div>
                <div className="w-1.5 h-1.5 bg-brand-accent rounded-full"></div>
                <div className="flex items-center space-x-1 font-medium">
                  <Clock className="w-4 h-4 text-brand-accent" />
                  <span>{workspace.operatingHours} WIB</span>
                </div>
                <div className="w-1.5 h-1.5 bg-brand-accent rounded-full"></div>
                <div className="flex items-center space-x-1 font-medium">
                  <Users className="w-4 h-4 text-brand-accent" />
                  <span>Maksimal {workspace.capacity} Orang</span>
                </div>
              </div>
            </div>

            {/* Map Pin Alamat */}
            <div className="flex items-start space-x-2.5 p-3.5 bg-brand-bg rounded-xl text-xs text-brand-text-primary border border-brand-border">
              <MapPin className="w-4.5 h-4.5 text-brand-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block mb-0.5">Alamat Lengkap</span>
                <span>{workspace.address}</span>
              </div>
            </div>

            {/* Deskripsi */}
            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-brand-text-primary">Deskripsi Ruangan</h3>
              <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
                {workspace.description}
              </p>
            </div>

            {/* Fasilitas */}
            <div className="space-y-3 pt-4 border-t border-brand-border">
              <h3 className="font-serif text-lg font-bold text-brand-text-primary">Fasilitas yang Tersedia</h3>
              <div className="grid grid-cols-2 gap-3 text-xs text-brand-text-primary font-medium">
                {workspace.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-2 bg-brand-bg/50 px-3 py-2.5 rounded-xl border border-brand-border">
                    <div className="w-5 h-5 bg-brand-primary/5 rounded-full flex items-center justify-center text-brand-primary shrink-0">
                      <Check className="w-3 h-3 stroke-[3px]" />
                    </div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Booking Widget & Pricing (5 columns) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="bg-brand-surface border border-brand-border rounded-2xl shadow-lg p-6 space-y-6">
            <div className="flex justify-between items-end pb-4 border-b border-brand-border">
              <span className="text-xs font-bold text-brand-text-secondary uppercase tracking-widest">
                Harga Sewa
              </span>
              <div className="flex items-baseline space-x-1 text-right">
                <span className="text-2xl font-extrabold text-brand-primary">
                  {formatPrice(workspace.pricePerHour)}
                </span>
                <span className="text-xs font-medium text-brand-text-secondary">/jam</span>
              </div>
            </div>

            {/* Quick config fields */}
            <div className="space-y-4">
              {/* Date selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                  Pilih Tanggal
                </label>
                <input
                  type="date"
                  value={bookingDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold text-brand-text-primary focus:outline-hidden focus:border-brand-primary cursor-pointer"
                />
              </div>

              {/* Time selection */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                    Mulai Jam
                  </label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold text-brand-text-primary focus:outline-hidden focus:border-brand-primary"
                  >
                    <option value="08:00">08:00 WIB</option>
                    <option value="09:00">09:00 WIB</option>
                    <option value="10:00">10:00 WIB</option>
                    <option value="11:00">11:00 WIB</option>
                    <option value="12:00">12:00 WIB</option>
                    <option value="13:00">13:00 WIB</option>
                    <option value="14:00">14:00 WIB</option>
                    <option value="15:00">15:00 WIB</option>
                    <option value="16:00">16:00 WIB</option>
                    <option value="17:00">17:00 WIB</option>
                    <option value="18:00">18:00 WIB</option>
                    <option value="19:00">19:00 WIB</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                    Durasi (Jam)
                  </label>
                  <select
                    value={bookingDuration}
                    onChange={(e) => setBookingDuration(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold text-brand-text-primary focus:outline-hidden focus:border-brand-primary"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((hr) => (
                      <option key={hr} value={hr}>
                        {hr} Jam
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guests Count */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                  Jumlah Orang
                </label>
                <select
                  value={bookingGuests}
                  onChange={(e) => setBookingGuests(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold text-brand-text-primary focus:outline-hidden focus:border-brand-primary"
                >
                  {Array.from({ length: Math.min(workspace.capacity, 15) }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      {num} Orang
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Pricing Summary */}
            <div className="p-4 bg-brand-bg rounded-xl border border-brand-border space-y-2.5 text-xs text-brand-text-primary">
              <span className="font-semibold block mb-1">Rincian Tarif</span>
              <div className="flex justify-between">
                <span className="text-brand-text-secondary">
                  Sewa Ruangan ({bookingDuration} jam)
                </span>
                <span>{formatPrice(workspace.pricePerHour)} x {bookingDuration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-text-secondary">Pajak & Layanan (Ppn 11%)</span>
                <span className="text-brand-success">Termasuk (Gratis)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-text-secondary">Voucher Coffee Shop</span>
                <span className="text-brand-success">Termasuk</span>
              </div>
              <div className="border-t border-brand-border pt-2 flex justify-between font-bold text-brand-text-primary text-sm">
                <span>Total Tagihan</span>
                <span className="text-brand-primary">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            {/* Direct CTA button */}
            <div className="space-y-3">
              <button
                id="initiate-booking-btn"
                onClick={handleBookNow}
                disabled={!workspace.isAvailable}
                className={`w-full py-3.5 text-white font-semibold text-sm rounded-xl tracking-wide shadow-md transition-all hover:scale-[1.01] flex items-center justify-center space-x-2 cursor-pointer ${
                  workspace.isAvailable
                    ? 'bg-brand-primary hover:bg-brand-primary/95'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Pesan Sekarang (Book Now)</span>
              </button>

              <div className="flex items-center justify-center space-x-1.5 text-[10px] text-brand-text-secondary font-medium">
                <ShieldCheck className="w-4 h-4 text-brand-primary" />
                <span>Pembayaran aman. Konfirmasi langsung & instan.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Partner Logo & Info Modal Overlay */}
      {isEditingPartner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-brand-surface border border-brand-border rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-6">
            <button
              onClick={() => setIsEditingPartner(false)}
              className="absolute top-4 right-4 text-brand-text-secondary hover:text-brand-text-primary cursor-pointer p-1.5 rounded-full hover:bg-brand-bg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 text-center">
              <h3 className="font-serif text-xl font-bold text-brand-text-primary">
                Edit Informasi & Logo Mitra Space
              </h3>
              <p className="text-xs text-brand-text-secondary">
                Lakukan modifikasi branding untuk mitra coffee shop yang terpilih ini.
              </p>
            </div>

            <form onSubmit={handleSavePartnerChanges} className="space-y-4">
              {/* Coffee Shop Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                  Nama Coffee Shop (Mitra)
                </label>
                <input
                  type="text"
                  required
                  value={editCoffeeShop}
                  onChange={(e) => setEditCoffeeShop(e.target.value)}
                  placeholder="Contoh: Kopi Kenangan Heritage"
                  className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-xs font-semibold focus:outline-hidden focus:border-brand-primary"
                />
              </div>

              {/* Workspace Room Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                  Nama Workspace Room
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Contoh: Glasshouse Room"
                  className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-xs font-semibold focus:outline-hidden focus:border-brand-primary"
                />
              </div>

              {/* Price per hour */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                  Tarif Sewa Per Jam (IDR)
                </label>
                <input
                  type="number"
                  required
                  min="5000"
                  step="500"
                  value={editPrice}
                  onChange={(e) => setEditPrice(Number(e.target.value))}
                  placeholder="Contoh: 45000"
                  className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-xs font-semibold focus:outline-hidden focus:border-brand-primary"
                />
              </div>

              {/* Logo Select */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block">
                  Pilih Preset Logo Mitra
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {presetLogos.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setEditLogo(preset.url)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all p-0.5 cursor-pointer flex items-center justify-center ${
                        editLogo === preset.url ? 'border-brand-primary bg-brand-primary/5' : 'border-brand-border hover:border-brand-accent'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                      {editLogo === preset.url && (
                        <div className="absolute inset-0 bg-brand-primary/20 flex items-center justify-center rounded-lg">
                          <Check className="w-5 h-5 text-white stroke-[3px]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Logo URL */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary block flex items-center justify-between">
                  <span>Atau Tempel URL Logo Kustom</span>
                  <Link className="w-3.5 h-3.5 text-brand-text-secondary" />
                </label>
                <input
                  type="url"
                  value={editLogo}
                  onChange={(e) => setEditLogo(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3.5 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-xs focus:outline-hidden focus:border-brand-primary"
                />
              </div>

              {/* Submit / Action buttons */}
              <div className="pt-4 flex space-x-3 text-xs">
                <button
                  type="button"
                  onClick={() => setIsEditingPartner(false)}
                  className="flex-1 py-3 border border-brand-border rounded-xl font-bold text-brand-text-secondary hover:bg-brand-bg hover:text-brand-text-primary transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl font-bold transition-all shadow-md cursor-pointer flex items-center justify-center space-x-1"
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>Simpan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
