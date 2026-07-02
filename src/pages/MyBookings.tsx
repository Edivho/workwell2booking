/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Calendar, Clock, QrCode, FileText, CheckCircle, ArrowUpRight, X, Sparkles, Clipboard, Check, Download, Edit } from 'lucide-react';
import { Booking, Workspace } from '../types';
import { WORKSPACES } from '../data/workspaces';
import { jsPDF } from 'jspdf';

interface MyBookingsProps {
  bookings: Booking[];
  setCurrentPage: (page: string) => void;
  setSelectedWorkspace: (workspace: Workspace) => void;
  onCancelBooking: (bookingId: string) => void;
  onUpdateBooking: (updatedBooking: Booking) => void;
  workspaces: Workspace[];
}

export default function MyBookings({
  bookings,
  setCurrentPage,
  setSelectedWorkspace,
  onCancelBooking,
  onUpdateBooking,
  workspaces
}: MyBookingsProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [selectedQRBooking, setSelectedQRBooking] = useState<Booking | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [localEditBooking, setLocalEditBooking] = useState<Booking | null>(null);

  // Filter bookings by active tab
  const filteredBookings = bookings.filter((b) => b.status === activeTab);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleCopyBookingId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleGoToDetail = (workspaceId: string) => {
    const ws = workspaces.find((w) => w.id === workspaceId);
    if (ws) {
      setSelectedWorkspace(ws);
      setCurrentPage('detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDownloadPDF = (booking: Booking) => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [80, 150]
      });

      // Background color
      doc.setFillColor(250, 247, 245);
      doc.rect(0, 0, 80, 150, 'F');

      // Top colored bar
      doc.setFillColor(140, 94, 60);
      doc.rect(0, 0, 80, 8, 'F');

      // Title header
      doc.setTextColor(255, 255, 255);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('WORK WELL PASS', 40, 5, { align: 'center' });

      // Subtitle
      doc.setTextColor(43, 38, 35);
      doc.setFontSize(12);
      doc.text(booking.coffeeShop, 40, 18, { align: 'center' });

      // Border line
      doc.setDrawColor(234, 219, 206);
      doc.setLineWidth(0.3);
      doc.line(10, 23, 70, 23);

      // Ticket Title
      doc.setFontSize(10);
      doc.setFont('Helvetica', 'bold');
      doc.text(booking.workspaceName, 40, 29, { align: 'center' });

      // Details
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(112, 100, 94);

      doc.text('NAMA PENYEWA', 15, 38);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      doc.text(booking.renterName || 'Anonim', 15, 42);

      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('HARI & TANGGAL', 15, 50);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      const formattedDate = new Date(booking.date).toLocaleDateString('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
      doc.text(formattedDate, 15, 54);

      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('WAKTU / JAM', 15, 62);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      doc.text(`${booking.startTime} WIB (${booking.durationHours} Jam)`, 15, 66);

      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('TOTAL TARIF', 15, 74);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      doc.text(new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(booking.totalPrice), 15, 78);

      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('STATUS AKSES', 15, 86);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(21, 128, 61);
      doc.text(booking.status.toUpperCase(), 15, 90);

      // Booking ID line
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('BOOKING ID', 15, 98);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(140, 94, 60);
      doc.text(booking.id, 15, 102);

      // Perforation line
      doc.setLineDashPattern([2, 1], 0);
      doc.line(10, 108, 70, 108);
      doc.setLineDashPattern([], 0);

      // Draw Simulated QR Code
      doc.setFillColor(43, 38, 35);
      doc.rect(28, 112, 24, 24, 'F');
      doc.setFillColor(255, 255, 255);
      doc.rect(30, 114, 6, 6, 'F');
      doc.rect(44, 114, 6, 6, 'F');
      doc.rect(30, 128, 6, 6, 'F');
      doc.setFillColor(43, 38, 35);
      doc.rect(32, 116, 2, 2, 'F');
      doc.rect(46, 116, 2, 2, 'F');
      doc.rect(32, 130, 2, 2, 'F');

      // Scan instruction
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(112, 100, 94);
      doc.text('Tunjukkan QR ini ke Barista', 40, 141, { align: 'center' });

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(6);
      doc.text('Valid & Instan • Didukung oleh Work Well', 40, 145, { align: 'center' });

      doc.save(`WorkWell-CheckIn-${booking.id}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('Gagal membuat PDF. Silakan coba lagi.');
    }
  };

  return (
    <div id="my-bookings-page" className="max-w-4xl mx-auto px-4 pt-32 pb-24 animate-fade-in space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text-primary tracking-tight">
          Riwayat Pemesanan Saya
        </h1>
        <p className="text-sm text-brand-text-secondary">
          Kelola reservasi ruang kerja aktif Anda dan pantau riwayat check-in sebelumnya.
        </p>
      </div>

      {/* Tabs list (Upcoming, Completed, Cancelled) */}
      <div className="flex border-b border-brand-border">
        {([
          { id: 'upcoming', label: 'Akan Datang (Upcoming)' },
          { id: 'completed', label: 'Selesai (Completed)' },
          { id: 'cancelled', label: 'Dibatalkan (Cancelled)' }
        ] as const).map((tab) => {
          const isActive = activeTab === tab.id;
          const count = bookings.filter((b) => b.status === tab.id).length;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-4 text-center border-b-2 text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'border-brand-primary text-brand-primary font-bold'
                  : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary hover:border-brand-border'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] ${
                isActive ? 'bg-brand-primary/10 text-brand-primary font-bold' : 'bg-brand-bg text-brand-text-secondary'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bookings Lists Content */}
      <div className="space-y-4">
        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-brand-surface border border-brand-border rounded-2xl p-5 sm:p-6 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              {/* Left Side: Booking core details */}
              <div className="flex items-start space-x-4">
                <div className="relative aspect-video w-24 sm:w-28 rounded-xl overflow-hidden border border-brand-border shrink-0 bg-gray-50">
                  <img
                    src={booking.workspaceImage}
                    alt={booking.workspaceName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-brand-primary uppercase tracking-wider text-[9px]">
                      {booking.coffeeShop}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        booking.status === 'upcoming'
                          ? 'bg-[#EBFDF2] text-[#15803D]'
                          : booking.status === 'completed'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-sm sm:text-base font-bold text-brand-text-primary leading-tight">
                    {booking.workspaceName}
                  </h3>

                  {/* Date & Time slots Row */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-brand-text-secondary">
                    <div className="flex items-center space-x-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-brand-accent" />
                      <span>{new Date(booking.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-brand-accent" />
                      <span>{booking.startTime} WIB ({booking.durationHours} Jam)</span>
                    </div>
                  </div>

                  {booking.renterName && (
                    <div className="text-[11px] font-bold text-brand-text-primary">
                      Penyewa: <span className="text-brand-primary">{booking.renterName}</span>
                    </div>
                  )}

                  <div className="text-[10px] text-brand-text-secondary flex items-center space-x-2">
                    <span>Booking ID: <b className="font-sans font-semibold text-brand-text-primary">{booking.id}</b></span>
                    <button
                      onClick={() => handleCopyBookingId(booking.id)}
                      className="text-brand-primary hover:underline font-semibold"
                    >
                      {copiedId === booking.id ? 'Tersalin' : 'Salin'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Side: Price & Actions */}
              <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-brand-border">
                <div className="text-left sm:text-right">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-brand-text-secondary leading-none">
                    Total Tarif
                  </span>
                  <p className="text-sm font-extrabold text-brand-primary font-sans mt-0.5">
                    {formatPrice(booking.totalPrice)}
                  </p>
                </div>                 <div className="flex items-center space-x-2">
                  {booking.status === 'upcoming' && (
                    <>
                      {/* Show QR code trigger */}
                      <button
                        onClick={() => setSelectedQRBooking(booking)}
                        className="px-3 py-2 bg-brand-surface border border-brand-border hover:bg-brand-bg text-brand-text-primary text-xs font-semibold rounded-xl flex items-center space-x-1 shadow-xs cursor-pointer"
                        title="Tampilkan QR Code check-in"
                      >
                        <QrCode className="w-4 h-4 text-brand-primary" />
                        <span>QR Code</span>
                      </button>

                      {/* Download PDF Pass trigger */}
                      <button
                        onClick={() => handleDownloadPDF(booking)}
                        className="px-3 py-2 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-semibold rounded-xl flex items-center space-x-1 shadow-sm cursor-pointer"
                        title="Download Tiket Masuk (PDF)"
                      >
                        <Download className="w-4 h-4" />
                        <span>PDF Tiket</span>
                      </button>

                      {/* Cancel Booking option */}
                      <button
                        onClick={() => {
                          if (confirm('Apakah Anda yakin ingin membatalkan pesanan workspace ini?')) {
                            onCancelBooking(booking.id);
                          }
                        }}
                        className="px-2.5 py-2 border border-red-200 hover:bg-red-50 text-red-600 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Batal
                      </button>
                    </>
                  )}

                  {/* Edit Booking option */}
                  <button
                    onClick={() => setLocalEditBooking({ ...booking })}
                    className="px-2.5 py-2 border border-brand-primary/20 hover:bg-brand-primary/5 text-brand-primary rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
                    title="Edit Detail Pemesanan"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleGoToDetail(booking.workspaceId)}
                    className="p-2 border border-brand-border hover:bg-brand-bg text-brand-text-secondary hover:text-brand-text-primary rounded-xl text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                    title="Buka Detail Ruangan"
                  >
                    <FileText className="w-4 h-4" />
                    <span className="hidden sm:inline">Detail</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          /* Empty State component inside dynamic tabs */
          <div className="bg-brand-surface border border-brand-border rounded-3xl p-12 text-center max-w-md mx-auto my-12 space-y-4">
            <div className="w-14 h-14 bg-brand-primary/5 text-brand-primary rounded-full flex items-center justify-center mx-auto">
              <Calendar className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-base font-bold text-brand-text-primary">
                Belum Ada Pesanan
              </h3>
              <p className="text-xs text-brand-text-secondary leading-relaxed">
                Anda tidak memiliki transaksi dengan status ini. Temukan workspace bermitra terbaik dan mulailah memesan sekarang!
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentPage('explore');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 bg-brand-primary text-white text-xs font-semibold rounded-xl"
            >
              Cari Ruangan Workspace
            </button>
          </div>
        )}
      </div>

      {/* 3. POPUP MODAL FOR ACTIVE QR CODE */}
      {selectedQRBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-secondary/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-brand-surface border border-brand-border rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl relative">
            <div className="h-2 bg-brand-primary"></div>

            <button
              onClick={() => setSelectedQRBooking(null)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-brand-bg text-brand-text-secondary hover:text-brand-text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 text-center space-y-6">
              <div className="space-y-1 text-center">
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-brand-primary block">
                  Check-in Pass
                </span>
                <h3 className="font-serif text-lg font-bold text-brand-text-primary">
                  {selectedQRBooking.coffeeShop}
                </h3>
                <p className="text-xs text-brand-text-secondary font-medium">
                  {selectedQRBooking.workspaceName}
                </p>
              </div>

              {/* QR Vector Frame */}
              <div className="p-4 bg-brand-bg border border-brand-border rounded-2xl inline-block mx-auto">
                <div className="w-40 h-40 bg-slate-900 rounded-lg p-3.5 flex flex-col justify-center items-center">
                  <div className="grid grid-cols-5 gap-1.5 w-full h-full text-white">
                    {Array.from({ length: 25 }).map((_, i) => {
                      const isFilled = (i % 2 === 0 && i % 4 !== 0) || i === 0 || i === 4 || i === 20 || i === 24 || i === 8 || i === 12;
                      return (
                        <div
                          key={i}
                          className={`rounded-xs ${
                            isFilled ? 'bg-white' : 'bg-transparent'
                          }`}
                        ></div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="text-xs space-y-1 bg-brand-bg/60 p-3 rounded-xl border border-brand-border max-w-xs mx-auto">
                <div className="flex justify-between">
                  <span className="text-brand-text-secondary">Booking ID:</span>
                  <span className="font-bold text-brand-text-primary">{selectedQRBooking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-text-secondary">Waktu:</span>
                  <span className="font-bold text-brand-text-primary">{selectedQRBooking.startTime} WIB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-text-secondary">Durasi:</span>
                  <span className="font-bold text-brand-text-primary">{selectedQRBooking.durationHours} Jam</span>
                </div>
              </div>

              {/* Download PDF button inside Modal */}
              <button
                onClick={() => handleDownloadPDF(selectedQRBooking)}
                className="w-full py-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 shadow-sm cursor-pointer transition-all hover:scale-101"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Pass Masuk (PDF)</span>
              </button>

              <p className="text-[10px] text-brand-text-secondary leading-normal px-2">
                Tunjukkan QR code check-in ini kepada barista/reps di lokasi kopi terdaftar untuk mengaktifkan voucher WiFi & minuman pendukung.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* EDIT BOOKING MODAL (Database-Ready Integration) */}
      {localEditBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-brand-surface border border-brand-border rounded-3xl max-w-lg w-full shadow-2xl p-6 sm:p-8 relative space-y-6">
            <button
              onClick={() => setLocalEditBooking(null)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-brand-bg text-brand-text-secondary hover:text-brand-text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-brand-primary block">
                Database Edit Mode
              </span>
              <h3 className="font-serif text-xl font-bold text-brand-text-primary">
                Edit Data Reservasi Workspace
              </h3>
              <p className="text-xs text-brand-text-secondary">
                Sesuaikan detail data booking di bawah ini. Tarif total akan diperbarui otomatis sesuai durasi.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!localEditBooking.renterName?.trim()) {
                  alert('Nama lengkap penyewa tidak boleh kosong!');
                  return;
                }
                
                // Recalculate price
                const ws = workspaces.find((w) => w.id === localEditBooking.workspaceId);
                if (ws) {
                  const subTotal = ws.pricePerHour * localEditBooking.durationHours;
                  localEditBooking.totalPrice = subTotal + 2500; // Layanan admin
                }
                
                onUpdateBooking(localEditBooking);
                setLocalEditBooking(null);
                alert('Pemesanan berhasil diperbarui dalam database!');
              }}
              className="space-y-4 text-xs"
            >
              {/* Renter Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary">
                  Nama Lengkap Penyewa
                </label>
                <input
                  type="text"
                  value={localEditBooking.renterName || ''}
                  onChange={(e) => setLocalEditBooking({ ...localEditBooking, renterName: e.target.value })}
                  className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary text-brand-text-primary"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Date */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary">
                    Tanggal Booking
                  </label>
                  <input
                    type="date"
                    value={localEditBooking.date}
                    onChange={(e) => setLocalEditBooking({ ...localEditBooking, date: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary text-brand-text-primary"
                    required
                  />
                </div>

                {/* Start Time */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary">
                    Jam Mulai (WIB)
                  </label>
                  <select
                    value={localEditBooking.startTime}
                    onChange={(e) => setLocalEditBooking({ ...localEditBooking, startTime: e.target.value })}
                    className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary text-brand-text-primary cursor-pointer"
                  >
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map((time) => (
                      <option key={time} value={time}>{time} WIB</option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary">
                    Durasi Sewa
                  </label>
                  <select
                    value={localEditBooking.durationHours}
                    onChange={(e) => setLocalEditBooking({ ...localEditBooking, durationHours: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary text-brand-text-primary cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((hours) => (
                      <option key={hours} value={hours}>{hours} Jam</option>
                    ))}
                  </select>
                </div>

                {/* Guests Count */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary">
                    Kapasitas Tamu
                  </label>
                  <select
                    value={localEditBooking.guestsCount}
                    onChange={(e) => setLocalEditBooking({ ...localEditBooking, guestsCount: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-semibold focus:outline-hidden focus:border-brand-primary text-brand-text-primary cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].map((num) => (
                      <option key={num} value={num}>{num} Orang</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Status */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary">
                  Status Reservasi
                </label>
                <select
                  value={localEditBooking.status}
                  onChange={(e) => setLocalEditBooking({ ...localEditBooking, status: e.target.value as any })}
                  className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border rounded-xl text-sm font-bold focus:outline-hidden focus:border-brand-primary text-brand-text-primary cursor-pointer"
                >
                  <option value="upcoming">Upcoming (Aktif / Mendatang)</option>
                  <option value="completed">Completed (Selesai)</option>
                  <option value="cancelled">Cancelled (Dibatalkan)</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-brand-border flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setLocalEditBooking(null)}
                  className="px-5 py-2.5 border border-brand-border hover:bg-brand-bg rounded-xl text-xs font-semibold text-brand-text-secondary cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-bold rounded-xl shadow-sm transition-all hover:scale-101 cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
