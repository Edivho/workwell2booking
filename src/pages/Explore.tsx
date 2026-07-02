/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, MapPin, DollarSign, Star, Users, Coffee, Check, X, RefreshCw } from 'lucide-react';
import { Workspace } from '../types';
import { WORKSPACES } from '../data/workspaces';
import WorkspaceCard from '../components/WorkspaceCard';

interface ExploreProps {
  setCurrentPage: (page: string) => void;
  setSelectedWorkspace: (workspace: Workspace) => void;
  searchFilters: { city: string; date: string; guests: number };
  setSearchFilters: (filters: { city: string; date: string; guests: number }) => void;
  workspaces: Workspace[];
}

export default function Explore({ setCurrentPage, setSelectedWorkspace, searchFilters, setSearchFilters, workspaces }: ExploreProps) {
  // Filters State
  const [selectedCity, setSelectedCity] = useState(searchFilters.city || '');
  const [maxPrice, setMaxPrice] = useState<number>(65000);
  const [minCapacity, setMinCapacity] = useState<number>(searchFilters.guests || 1);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Sync with homepage search trigger
  useEffect(() => {
    if (searchFilters.city !== selectedCity) {
      setSelectedCity(searchFilters.city);
    }
    if (searchFilters.guests !== minCapacity) {
      setMinCapacity(searchFilters.guests);
    }
  }, [searchFilters]);

  // List of unique cities
  const cities = ['Jakarta Selatan', 'Jakarta Pusat', 'Bandung', 'Bali', 'Surabaya'];

  // List of popular amenities
  const amenitiesList = [
    'High-speed Wi-Fi',
    'Power Outlet',
    'Air Conditioner',
    'Ergonomic Chairs',
    'Free Flow Water',
    'Quiet Zone',
    'Outdoor Workspace'
  ];

  const handleToggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((item) => item !== amenity) : [...prev, amenity]
    );
  };

  const handleResetFilters = () => {
    setSelectedCity('');
    setMaxPrice(65000);
    setMinCapacity(1);
    setMinRating(null);
    setSelectedAmenities([]);
    setSearchQuery('');
    setSearchFilters({ city: '', date: '', guests: 1 });
  };

  // Filter Logic
  const filteredWorkspaces = workspaces.filter((ws) => {
    // 1. Search Query Filter (Workspace name or coffee shop name)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchName = ws.name.toLowerCase().includes(query);
      const matchCoffee = ws.coffeeShop.toLowerCase().includes(query);
      const matchAddress = ws.address.toLowerCase().includes(query);
      if (!matchName && !matchCoffee && !matchAddress) return false;
    }

    // 2. City Filter
    if (selectedCity && ws.city !== selectedCity) {
      return false;
    }

    // 3. Price Filter
    if (ws.pricePerHour > maxPrice) {
      return false;
    }

    // 4. Capacity Filter
    if (ws.capacity < minCapacity) {
      return false;
    }

    // 5. Rating Filter
    if (minRating && ws.rating < minRating) {
      return false;
    }

    // 6. Amenities Filter
    if (selectedAmenities.length > 0) {
      const hasAllAmenities = selectedAmenities.every((amenity) =>
        ws.amenities.some((a) => a.toLowerCase().includes(amenity.toLowerCase()))
      );
      if (!hasAllAmenities) return false;
    }

    return true;
  });

  const handleSelectWorkspace = (ws: Workspace) => {
    setSelectedWorkspace(ws);
    setCurrentPage('detail');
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
    <div id="explore-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 animate-fade-in">
      {/* Search Header Area */}
      <div className="mb-10 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-extrabold text-brand-text-primary tracking-tight">
              Cari Workspace Anda
            </h1>
            <p className="text-sm text-brand-text-secondary">
              Temukan ruang terbaik untuk bekerja, meeting harian, atau fokus mendalam.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Cari nama cafe atau lokasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-brand-surface border border-brand-border rounded-xl text-sm font-medium focus:outline-hidden focus:border-brand-primary transition-all shadow-xs"
            />
            <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-brand-text-secondary" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-brand-text-secondary hover:text-brand-text-primary"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 bg-brand-surface p-6 rounded-2xl border border-brand-border h-fit sticky top-24 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-brand-border">
            <div className="flex items-center space-x-2">
              <SlidersHorizontal className="w-4.5 h-4.5 text-brand-primary" />
              <h2 className="font-serif text-base font-bold text-brand-text-primary">Filter Ruangan</h2>
            </div>
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-brand-primary hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* 1. Lokasi (City Select) */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
              Lokasi / Kota
            </label>
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedCity('')}
                className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                  selectedCity === ''
                    ? 'bg-brand-primary/5 text-brand-primary font-semibold'
                    : 'text-brand-text-primary hover:bg-brand-bg'
                }`}
              >
                <span>Semua Lokasi</span>
                {selectedCity === '' && <Check className="w-3.5 h-3.5" />}
              </button>
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    selectedCity === city
                      ? 'bg-brand-primary/5 text-brand-primary font-semibold'
                      : 'text-brand-text-primary hover:bg-brand-bg'
                  }`}
                >
                  <span>{city}</span>
                  {selectedCity === city && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Harga Maksimum (Price cap) */}
          <div className="space-y-2 pt-2 border-t border-brand-border">
            <div className="flex justify-between items-center text-xs">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
                Tarif Maksimum
              </label>
              <span className="font-semibold text-brand-primary">{formatPrice(maxPrice)}/jam</span>
            </div>
            <input
              type="range"
              min="20000"
              max="65000"
              step="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand-primary cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-brand-text-secondary font-medium">
              <span>Rp20rb</span>
              <span>Rp40rb</span>
              <span>Rp65rb</span>
            </div>
          </div>

          {/* 3. Kapasitas Minimum */}
          <div className="space-y-2 pt-2 border-t border-brand-border">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
              Jumlah Orang (Min.)
            </label>
            <div className="grid grid-cols-4 gap-1">
              {[1, 2, 5, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setMinCapacity(num)}
                  className={`py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    minCapacity === num
                      ? 'border-brand-primary bg-brand-primary text-white font-bold'
                      : 'border-brand-border text-brand-text-primary hover:bg-brand-bg'
                  }`}
                >
                  {num === 10 ? '10+' : num}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Rating Minimum */}
          <div className="space-y-2 pt-2 border-t border-brand-border">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
              Rating Minimum
            </label>
            <div className="flex space-x-1">
              {[4.5, 4.6, 4.7, 4.8, 4.9].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setMinRating(minRating === rating ? null : rating)}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold border flex items-center justify-center space-x-0.5 transition-all cursor-pointer ${
                    minRating === rating
                      ? 'border-brand-primary bg-brand-primary text-white font-bold'
                      : 'border-brand-border text-brand-text-primary hover:bg-brand-bg'
                  }`}
                >
                  <Star className="w-3 h-3 fill-current text-amber-500 shrink-0" />
                  <span>{rating}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Fasilitas (Amenities Checklist) */}
          <div className="space-y-2 pt-2 border-t border-brand-border">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text-secondary">
              Fasilitas Ruangan
            </label>
            <div className="space-y-1.5">
              {amenitiesList.map((amenity) => {
                const isSelected = selectedAmenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => handleToggleAmenity(amenity)}
                    className="flex items-center space-x-2 w-full text-left py-1 text-xs text-brand-text-primary hover:text-brand-primary transition-colors cursor-pointer"
                  >
                    <div
                      className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                        isSelected
                          ? 'border-brand-primary bg-brand-primary text-white'
                          : 'border-brand-border bg-transparent'
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                    </div>
                    <span className={isSelected ? 'font-semibold text-brand-primary' : ''}>
                      {amenity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content (Grid Area) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Active Filters Summary Header */}
          <div className="flex justify-between items-center">
            <p className="text-sm font-semibold text-brand-text-primary">
              Menampilkan <span className="text-brand-primary">{filteredWorkspaces.length}</span> Workspace yang cocok
            </p>
          </div>

          {/* Workspaces Grid */}
          {filteredWorkspaces.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorkspaces.map((workspace) => (
                <div key={workspace.id}>
                  <WorkspaceCard
                    workspace={workspace}
                    onSelect={handleSelectWorkspace}
                  />
                </div>
              ))}
            </div>
          ) : (
            /* Minimalist Empty State Component */
            <div className="bg-brand-surface border border-brand-border rounded-3xl p-12 text-center max-w-lg mx-auto my-12 space-y-5 animate-fade-in">
              <div className="w-16 h-16 bg-brand-primary/5 text-brand-primary rounded-full flex items-center justify-center mx-auto">
                <Coffee className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-brand-text-primary">
                  Workspace Tidak Ditemukan
                </h3>
                <p className="text-xs text-brand-text-secondary leading-relaxed">
                  Maaf, kami tidak menemukan workspace yang cocok dengan filter yang Anda pilih. Coba sesuaikan harga, lokasi, atau hilangkan beberapa filter fasilitas.
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-brand-primary text-white text-xs font-semibold rounded-xl shadow-sm hover:scale-[1.02] transition-transform cursor-pointer"
              >
                Reset Semua Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
