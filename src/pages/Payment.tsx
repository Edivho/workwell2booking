/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CreditCard, QrCode, Building, Wallet, ShieldCheck, HelpCircle, Loader2, Info } from 'lucide-react';
import { Workspace } from '../types';

interface PaymentProps {
  workspace: Workspace | null;
  setCurrentPage: (page: string) => void;
  bookingForm: {
    date: string;
    startTime: string;
    durationHours: number;
    guestsCount: number;
    renterName: string;
  };
  onCompletePayment: (paymentMethod: 'qris' | 'bank_transfer' | 'e_wallet') => void;
}

export default function Payment({
  workspace,
  setCurrentPage,
  bookingForm,
  onCompletePayment
}: PaymentProps) {
  const [selectedMethod, setSelectedMethod] = useState<'qris' | 'bank_transfer' | 'e_wallet'>('qris');
  const [selectedBank, setSelectedBank] = useState('bca');
  const [selectedWallet, setSelectedWallet] = useState('gopay');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!workspace) {
    return (
      <div className="pt-32 text-center max-w-md mx-auto space-y-4">
        <p className="text-sm text-brand-text-secondary">Tidak ada tagihan yang harus dibayar.</p>
        <button
          onClick={() => setCurrentPage('explore')}
          className="px-4 py-2 bg-brand-primary text-white text-xs font-semibold rounded-lg"
        >
          Kembali ke Explore
        </button>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const bookingFee = 2500; // Layanan admin
  const subTotal = workspace.pricePerHour * bookingForm.durationHours;
  const grandTotal = subTotal + bookingFee;

  const handlePayNow = () => {
    setIsProcessing(true);
    // Simulate premium co-working server loading verification
    setTimeout(() => {
      setIsProcessing(false);
      onCompletePayment(selectedMethod);
      setCurrentPage('qr-success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000); // 2 seconds high-fidelity loading state
  };

  return (
    <div id="payment-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 animate-fade-in">
      <div className="mb-10">
        <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-text-primary tracking-tight">
          Metode Pembayaran
        </h1>
        <p className="text-sm text-brand-text-secondary">
          Selesaikan transaksi pemesanan workspace Anda secara aman menggunakan metode pilihan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT COLUMN: Payment Methods Options (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-lg font-bold text-brand-text-primary pb-3 border-b border-brand-border">
              Pilih Cara Pembayaran
            </h2>

            {/* Methods Selectors row */}
            <div className="grid grid-cols-3 gap-3">
              {/* QRIS */}
              <button
                type="button"
                onClick={() => setSelectedMethod('qris')}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all cursor-pointer ${
                  selectedMethod === 'qris'
                    ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-bold shadow-xs'
                    : 'border-brand-border text-brand-text-secondary hover:bg-brand-bg hover:text-brand-text-primary'
                }`}
              >
                <QrCode className="w-6 h-6 shrink-0 text-brand-primary" />
                <span className="text-xs">QRIS Instan</span>
              </button>

              {/* Bank Transfer */}
              <button
                type="button"
                onClick={() => setSelectedMethod('bank_transfer')}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all cursor-pointer ${
                  selectedMethod === 'bank_transfer'
                    ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-bold shadow-xs'
                    : 'border-brand-border text-brand-text-secondary hover:bg-brand-bg hover:text-brand-text-primary'
                }`}
              >
                <Building className="w-6 h-6 shrink-0 text-brand-primary" />
                <span className="text-xs">Transfer Bank</span>
              </button>

              {/* E-Wallet */}
              <button
                type="button"
                onClick={() => setSelectedMethod('e_wallet')}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all cursor-pointer ${
                  selectedMethod === 'e_wallet'
                    ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-bold shadow-xs'
                    : 'border-brand-border text-brand-text-secondary hover:bg-brand-bg hover:text-brand-text-primary'
                }`}
              >
                <Wallet className="w-6 h-6 shrink-0 text-brand-primary" />
                <span className="text-xs">E-Wallet / OVO</span>
              </button>
            </div>

            {/* Dynamic details for the selected method */}
            <div className="p-5 bg-brand-bg rounded-xl border border-brand-border space-y-4 text-xs">
              {selectedMethod === 'qris' && (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2.5 text-brand-primary">
                    <QrCode className="w-5 h-5" />
                    <span className="font-bold text-sm">Pembayaran Instan via QRIS</span>
                  </div>
                  <p className="text-brand-text-secondary leading-relaxed">
                    Kode QRIS dinamis akan otomatis di-generate setelah Anda menekan tombol "Bayar Sekarang". Anda dapat men-scan kode tersebut menggunakan GoPay, OVO, Dana, LinkAja, BCA Mobile, atau aplikasi m-banking pilihan Anda.
                  </p>
                  <div className="bg-[#EBFDF2] text-[#15803D] p-3 rounded-lg border border-[#BCF0DA] flex items-center space-x-2">
                    <CheckCircleIcon className="w-4 h-4 shrink-0" />
                    <span className="font-semibold text-[11px]">Metode Paling Direkomendasikan (Konfirmasi Otomatis)</span>
                  </div>
                </div>
              )}

              {selectedMethod === 'bank_transfer' && (
                <div className="space-y-4">
                  <span className="font-bold text-sm text-brand-text-primary block">
                    Pilih Bank Virtual Account
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'bca', name: 'BCA Virtual Account' },
                      { id: 'mandiri', name: 'Mandiri Virtual Account' },
                      { id: 'bni', name: 'BNI Virtual Account' },
                      { id: 'permata', name: 'Permata Virtual Account' }
                    ].map((bank) => (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => setSelectedBank(bank.id)}
                        className={`p-3 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                          selectedBank === bank.id
                            ? 'border-brand-primary bg-brand-surface font-semibold text-brand-primary'
                            : 'border-brand-border bg-brand-surface text-brand-text-secondary hover:text-brand-text-primary'
                        }`}
                      >
                        <span>{bank.name}</span>
                        {selectedBank === bank.id && (
                          <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
                        )}
                      </button>
                    ))}
                  </div>
                  <p className="text-brand-text-secondary leading-relaxed">
                    Virtual Account beroperasi selama 24 jam. Pemesanan ruangan akan langsung diverifikasi otomatis secara real-time sesaat setelah transfer Anda berhasil terkirim.
                  </p>
                </div>
              )}

              {selectedMethod === 'e_wallet' && (
                <div className="space-y-4">
                  <span className="font-bold text-sm text-brand-text-primary block">
                    Pilih Dompet Digital (E-Wallet)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'gopay', name: 'GoPay' },
                      { id: 'ovo', name: 'OVO' },
                      { id: 'dana', name: 'Dana' }
                    ].map((wallet) => (
                      <button
                        key={wallet.id}
                        type="button"
                        onClick={() => setSelectedWallet(wallet.id)}
                        className={`p-3 rounded-lg border text-center transition-colors cursor-pointer ${
                          selectedWallet === wallet.id
                            ? 'border-brand-primary bg-brand-surface font-semibold text-brand-primary'
                            : 'border-brand-border bg-brand-surface text-brand-text-secondary hover:text-brand-text-primary'
                        }`}
                      >
                        <span>{wallet.name}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-brand-text-secondary leading-relaxed">
                    Masukkan nomor telepon aktif yang terhubung dengan akun E-Wallet Anda pada langkah pembayaran setelah menekan tombol "Bayar Sekarang".
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Bill Summary Box (5 columns) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="bg-brand-surface border border-brand-border rounded-2xl shadow-lg p-6 space-y-6">
            <h3 className="font-serif text-lg font-bold text-brand-text-primary pb-3 border-b border-brand-border">
              Ringkasan Pembayaran
            </h3>

            {/* Micro Details Workspace */}
            <div className="flex space-x-3 pb-4 border-b border-brand-border">
              <img
                src={workspace.images[0]}
                alt={workspace.name}
                className="w-16 h-12 rounded-lg object-cover border border-brand-border"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs">
                <span className="font-semibold text-brand-primary uppercase tracking-wider text-[9px] block">
                  {workspace.coffeeShop}
                </span>
                <span className="font-serif font-bold text-brand-text-primary mt-0.5 block">
                  {workspace.name}
                </span>
                {bookingForm.renterName && (
                  <span className="text-brand-text-primary font-bold block mt-1 text-[11px]">
                    Penyewa: {bookingForm.renterName}
                  </span>
                )}
                <span className="text-brand-text-secondary font-medium block mt-0.5">
                  {bookingForm.durationHours} jam • {bookingForm.guestsCount} orang
                </span>
              </div>
            </div>

            {/* Bill calculator ledger */}
            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between text-brand-text-secondary">
                <span>Biaya Sewa Pokok ({bookingForm.durationHours} jam)</span>
                <span className="font-medium text-brand-text-primary">{formatPrice(subTotal)}</span>
              </div>
              <div className="flex justify-between text-brand-text-secondary">
                <span>Layanan Keamanan & Admin</span>
                <span className="font-medium text-brand-text-primary">{formatPrice(bookingFee)}</span>
              </div>
              <div className="flex justify-between text-brand-text-secondary">
                <span>Pajak (PPN 11%)</span>
                <span className="text-brand-success font-medium">Gratis / Termasuk</span>
              </div>
              <div className="flex justify-between text-brand-text-secondary">
                <span>Voucher Signature Coffee</span>
                <span className="text-brand-success font-semibold">Free Voucher (Included)</span>
              </div>

              <div className="pt-3 border-t border-brand-border flex justify-between font-bold text-sm text-brand-text-primary">
                <span>Total Pembayaran</span>
                <span className="text-brand-primary text-lg font-extrabold">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Proceed Actions Button with loading state */}
            <div className="space-y-3 pt-2">
              <button
                id="execute-payment-btn"
                onClick={handlePayNow}
                disabled={isProcessing}
                className="w-full py-4 bg-brand-primary hover:bg-brand-primary/95 text-white font-semibold text-sm rounded-xl tracking-wide shadow-md hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Memproses Transaksi Aman...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>Bayar Sekarang ({formatPrice(grandTotal)})</span>
                  </>
                )}
              </button>

              <div className="flex items-start space-x-2 p-3 bg-brand-bg border border-brand-border rounded-xl text-[10px] text-brand-text-secondary leading-relaxed">
                <Info className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>
                  Dengan menekan "Bayar Sekarang", Anda menyetujui Ketentuan Penggunaan Layanan Mitra Kemitraan Work Well Open Office Space Indonesia.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Micro Helper Component
function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
