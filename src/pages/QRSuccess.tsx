/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Download, Share2, Home as HomeIcon, Calendar, Clock, MapPin, Coffee, ClipboardCheck } from 'lucide-react';
import { Workspace } from '../types';
import { jsPDF } from 'jspdf';

interface QRSuccessProps {
  workspace: Workspace | null;
  setCurrentPage: (page: string) => void;
  bookingForm: {
    date: string;
    startTime: string;
    durationHours: number;
    guestsCount: number;
    renterName: string;
  };
  lastBookingId: string;
}

export default function QRSuccess({
  workspace,
  setCurrentPage,
  bookingForm,
  lastBookingId
}: QRSuccessProps) {
  const [copied, setCopied] = useState(false);

  if (!workspace) {
    return (
      <div className="pt-32 text-center max-w-md mx-auto space-y-4 animate-fade-in">
        <p className="text-sm text-brand-text-secondary">Tidak ada data transaksi yang aktif.</p>
        <button
          onClick={() => setCurrentPage('home')}
          className="px-4 py-2 bg-brand-primary text-white text-xs font-semibold rounded-lg"
        >
          Kembali ke Home
        </button>
      </div>
    );
  }

  const handleCopyId = () => {
    navigator.clipboard.writeText(lastBookingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [80, 150] // Receipt/pass form factor: 80mm wide by 150mm tall (elegant and premium!)
      });

      // Background color
      doc.setFillColor(250, 247, 245); // #FAF7F5 warm background
      doc.rect(0, 0, 80, 150, 'F');

      // Top colored bar
      doc.setFillColor(140, 94, 60); // #8C5E3C brand-primary
      doc.rect(0, 0, 80, 8, 'F');

      // Title header
      doc.setTextColor(255, 255, 255);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('WORK WELL PASS', 40, 5, { align: 'center' });

      // Subtitle
      doc.setTextColor(43, 38, 35); // text primary #2B2623
      doc.setFontSize(12);
      doc.text(workspace.coffeeShop, 40, 18, { align: 'center' });

      // Border line
      doc.setDrawColor(234, 219, 206); // #EADBCE
      doc.setLineWidth(0.3);
      doc.line(10, 23, 70, 23);

      // Ticket Title
      doc.setFontSize(10);
      doc.setFont('Helvetica', 'bold');
      doc.text(workspace.name, 40, 29, { align: 'center' });

      // Details
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(112, 100, 94); // text secondary

      doc.text('NAMA PENYEWA', 15, 38);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      doc.text(bookingForm.renterName || 'Anonim', 15, 42);

      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('HARI & TANGGAL', 15, 50);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      const formattedDate = new Date(bookingForm.date).toLocaleDateString('id-ID', {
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
      doc.text(`${bookingForm.startTime} WIB (${bookingForm.durationHours} Jam)`, 15, 66);

      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('KOTA / WILAYAH', 15, 74);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      doc.text(workspace.city, 15, 78);

      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('JUMLAH KUOTA', 15, 86);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(43, 38, 35);
      doc.text(`${bookingForm.guestsCount} Orang`, 15, 90);

      // Booking ID line
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(112, 100, 94);
      doc.text('BOOKING ID', 15, 98);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(140, 94, 60);
      doc.text(lastBookingId, 15, 102);

      // Perforation line
      doc.setLineDashPattern([2, 1], 0);
      doc.line(10, 108, 70, 108);
      doc.setLineDashPattern([], 0);

      // Draw Simulated QR Code
      doc.setFillColor(43, 38, 35);
      // outer square
      doc.rect(28, 112, 24, 24, 'F');
      // some white markers on top left, top right, bottom left for authenticity
      doc.setFillColor(255, 255, 255);
      doc.rect(30, 114, 6, 6, 'F');
      doc.rect(44, 114, 6, 6, 'F');
      doc.rect(30, 128, 6, 6, 'F');
      // inner dots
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

      // Save PDF
      doc.save(`WorkWell-CheckIn-${lastBookingId}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('Gagal membuat PDF. Silakan coba lagi.');
    }
  };

  const handleShare = () => {
    alert(`Link Booking ${lastBookingId} berhasil disalin ke papan klip. Bagikan dengan rekan tim Anda.`);
  };

  return (
    <div id="qr-success-page" className="max-w-md mx-auto px-4 pt-32 pb-24 animate-fade-in space-y-8">
      {/* 1. Success checkmark banner */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-[#D1FAE5] text-brand-success rounded-full flex items-center justify-center mx-auto shadow-md">
          <Check className="w-8 h-8 stroke-[3px]" />
        </div>
        <div className="space-y-1">
          <h1 className="font-serif text-2xl font-extrabold text-brand-text-primary tracking-tight">
            Pembayaran Berhasil!
          </h1>
          <p className="text-xs text-brand-text-secondary font-medium">
            Tiket masuk Open Office Space Anda sudah siap digunakan.
          </p>
        </div>
      </div>

      {/* 2. Apple Wallet-inspired Pass Card */}
      <div className="bg-brand-surface border border-brand-border rounded-3xl overflow-hidden shadow-xl relative">
        {/* Ticket Top accent */}
        <div className="h-2.5 bg-brand-primary"></div>

        <div className="p-6 space-y-6">
          {/* Coffee Shop Partnership Indicator */}
          <div className="flex justify-between items-center text-xs pb-4 border-b border-dashed border-brand-border">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand-primary/5 rounded-lg flex items-center justify-center text-brand-primary font-bold">
                W
              </div>
              <div>
                <span className="font-semibold text-brand-primary block text-[10px] uppercase tracking-wider leading-none">
                  Work Well Pass
                </span>
                <span className="text-brand-text-primary font-bold text-xs mt-0.5 block">{workspace.coffeeShop}</span>
              </div>
            </div>

            {/* Booking ID */}
            <div className="text-right">
              <span className="text-[9px] uppercase tracking-wider font-bold text-brand-text-secondary block">
                Booking ID
              </span>
              <button
                onClick={handleCopyId}
                className="text-xs font-bold text-brand-primary hover:underline flex items-center justify-end space-x-1"
                title="Salin Booking ID"
              >
                <span>{lastBookingId}</span>
                <ClipboardCheck className={`w-3.5 h-3.5 ${copied ? 'text-brand-success' : 'text-brand-text-secondary'}`} />
              </button>
            </div>
          </div>

          {/* Ticket Body Info */}
          <div className="space-y-4">
            <h3 className="font-serif font-extrabold text-brand-text-primary text-base">
              {workspace.name}
            </h3>

            {/* Grid particulars */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              {/* Renter Name */}
              <div className="col-span-2 space-y-0.5 pb-2 border-b border-dashed border-brand-border/60">
                <span className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary block">
                  Nama Penyewa
                </span>
                <span className="font-extrabold text-brand-text-primary text-sm">
                  {bookingForm.renterName || 'Anonim'}
                </span>
              </div>

              {/* Date */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary block">
                  Hari & Tanggal
                </span>
                <span className="font-bold text-brand-text-primary">
                  {new Date(bookingForm.date).toLocaleDateString('id-ID', {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
              </div>

              {/* Time */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary block">
                  Waktu / Jam
                </span>
                <span className="font-bold text-brand-text-primary">
                  {bookingForm.startTime} WIB ({bookingForm.durationHours} Jam)
                </span>
              </div>

              {/* Location */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary block">
                  Kota / Wilayah
                </span>
                <span className="font-bold text-brand-text-primary">
                  {workspace.city}
                </span>
              </div>

              {/* Guests */}
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-brand-text-secondary block">
                  Jumlah Kuota
                </span>
                <span className="font-bold text-brand-text-primary">
                  {bookingForm.guestsCount} Orang
                </span>
              </div>
            </div>
          </div>

          {/* Ticket Separator perforated look */}
          <div className="relative h-px border-t border-dashed border-brand-border my-2 flex justify-between items-center">
            <div className="w-5 h-5 bg-brand-bg rounded-full -ml-8.5 border-r border-brand-border"></div>
            <div className="w-5 h-5 bg-brand-bg rounded-full -mr-8.5 border-l border-brand-border"></div>
          </div>

          {/* LARGE QR CODE IN THE MIDDLE */}
          <div className="flex flex-col items-center justify-center space-y-3.5 pt-2">
            <div className="p-4 bg-white border border-brand-border rounded-2xl shadow-inner flex items-center justify-center">
              {/* Clean simulated vector QR code structure */}
              <div className="w-40 h-40 bg-slate-900 rounded-lg p-2.5 flex flex-wrap gap-0.5 justify-center items-center">
                {/* Simulated QR blocks */}
                <div className="grid grid-cols-5 gap-1.5 w-full h-full text-white">
                  {Array.from({ length: 25 }).map((_, i) => {
                    const isFilled = (i % 2 === 0 && i % 3 !== 0) || i === 0 || i === 4 || i === 20 || i === 24 || i === 12;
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
            <div className="text-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                Tunjukkan QR Code ke Barista
              </span>
              <p className="text-[9px] text-brand-text-secondary leading-none mt-1">
                Gunakan QR Code ini saat check-in untuk akses Wi-Fi & penukaran kopi gratis.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Action Buttons Row */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {/* Download QR */}
          <button
            onClick={handleDownload}
            className="py-3 px-4 bg-brand-surface border border-brand-border hover:bg-brand-bg rounded-xl text-xs font-semibold text-brand-text-primary flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 text-brand-primary" />
            <span>Download QR</span>
          </button>

          {/* Share QR */}
          <button
            onClick={handleShare}
            className="py-3 px-4 bg-brand-surface border border-brand-border hover:bg-brand-bg rounded-xl text-xs font-semibold text-brand-text-primary flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
          >
            <Share2 className="w-4 h-4 text-brand-primary" />
            <span>Bagikan QR</span>
          </button>
        </div>

        {/* Back to Home Button */}
        <button
          onClick={() => {
            setCurrentPage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full py-3.5 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
        >
          <HomeIcon className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>
    </div>
  );
}
