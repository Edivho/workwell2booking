/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Briefcase, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-brand-secondary text-white border-t border-brand-secondary/80 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1.5 flex flex-col space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center shadow-md">
                <Briefcase className="w-5.5 h-5.5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight leading-tight">
                  Work <span className="text-brand-accent">Well</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-brand-accent/80 -mt-1 font-semibold">
                  Open Office Space
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Work Well bermitra dengan berbagai coffee shop dan lounge terkemuka di Indonesia untuk menghadirkan workspace berkualitas tinggi yang produktif, fleksibel, dan nyaman untuk Anda.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 flex flex-col space-y-4">
            <h3 className="font-semibold text-brand-accent text-sm tracking-wider uppercase">Menu Utama</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNavigate('home')}
                  className="text-gray-300 hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Home Halaman Utama
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('explore')}
                  className="text-gray-300 hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Explore Workspace
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('my-booking')}
                  className="text-gray-300 hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Pesanan Saya
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('profile')}
                  className="text-gray-300 hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Profil Pengguna
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Cities */}
          <div className="col-span-1 flex flex-col space-y-4">
            <h3 className="font-semibold text-brand-accent text-sm tracking-wider uppercase">Kota Populer</h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-brand-accent rounded-full"></span>
                <span>Jakarta Selatan (Senopati, Kemang)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-brand-accent rounded-full"></span>
                <span>Bandung (Dago, Braga)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-brand-accent rounded-full"></span>
                <span>Bali (Sanur, Canggu)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-brand-accent rounded-full"></span>
                <span>Surabaya (Wiyung)</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-span-1 flex flex-col space-y-4">
            <h3 className="font-semibold text-brand-accent text-sm tracking-wider uppercase">Hubungi Kami</h3>
            <ul className="space-y-3.5 text-sm text-gray-300">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4.5 h-4.5 text-brand-accent shrink-0 mt-0.5" />
                <span>Jl. Senopati No. 12, Kebayoran Baru, Jakarta Selatan, 12190</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4.5 h-4.5 text-brand-accent shrink-0" />
                <a href="mailto:support@workwell.id" className="hover:text-white transition-colors">
                  support@workwell.id
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4.5 h-4.5 text-brand-accent shrink-0" />
                <a href="tel:+62215550212" className="hover:text-white transition-colors">
                  +62 (21) 555-0212
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-gray-700/50 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Work Well Indonesia. Hak Cipta Dilindungi.</p>
          <div className="flex space-x-6">
            <span className="hover:text-white transition-colors cursor-pointer">Syarat & Ketentuan</span>
            <span className="hover:text-white transition-colors cursor-pointer">Kebijakan Privasi</span>
            <span className="hover:text-white transition-colors cursor-pointer">Pusat Bantuan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
