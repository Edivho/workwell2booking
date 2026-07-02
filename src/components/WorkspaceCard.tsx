/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, Users, MapPin, Sparkles } from 'lucide-react';
import { Workspace } from '../types';

interface WorkspaceCardProps {
  workspace: Workspace;
  onSelect: (workspace: Workspace) => void;
}

export default function WorkspaceCard({ workspace, onSelect }: WorkspaceCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div
      id={`workspace-card-${workspace.id}`}
      className="group bg-brand-surface rounded-2xl overflow-hidden border border-brand-border hover:border-brand-accent/50 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
    >
      {/* Workspace Image & Badge Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 shrink-0">
        <img
          src={workspace.images[0]}
          alt={workspace.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Promo / Feature Tag */}
        {workspace.promoText && (
          <div className="absolute top-4 left-4 z-10 flex items-center space-x-1 px-3 py-1 bg-brand-primary text-white text-[11px] font-semibold tracking-wider uppercase rounded-full shadow-sm animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{workspace.promoText}</span>
          </div>
        )}

        {/* Availability Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider shadow-sm ${
              workspace.isAvailable
                ? 'bg-[#EBFDF2] text-[#15803D] border border-[#BCF0DA]'
                : 'bg-red-50 text-red-700 border border-red-100'
            }`}
          >
            {workspace.isAvailable ? 'Available' : 'Full Booked'}
          </span>
        </div>

        {/* Floating City Tag */}
        <div className="absolute bottom-3 left-3 bg-brand-surface/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-xs font-medium text-brand-text-primary flex items-center space-x-1">
          <MapPin className="w-3.5 h-3.5 text-brand-primary" />
          <span>{workspace.city}</span>
        </div>
      </div>

      {/* Workspace Information Content */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div className="space-y-2">
          {/* Coffee Shop & Rating Row */}
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center space-x-2">
              {workspace.logo && (
                <img
                  src={workspace.logo}
                  alt={workspace.coffeeShop}
                  className="w-5 h-5 rounded-full object-cover border border-brand-border shrink-0"
                  referrerPolicy="no-referrer"
                />
              )}
              <span className="font-semibold text-brand-primary uppercase tracking-wider text-[10px] line-clamp-1">
                {workspace.coffeeShop}
              </span>
            </div>
            <div className="flex items-center space-x-1 text-amber-500 bg-amber-500/5 px-2 py-0.5 rounded-md font-medium shrink-0">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{workspace.rating}</span>
              <span className="text-gray-400 font-normal">({workspace.reviewsCount})</span>
            </div>
          </div>

          {/* Workspace Title */}
          <h3 className="font-serif text-lg font-bold text-brand-text-primary group-hover:text-brand-primary transition-colors line-clamp-1">
            {workspace.name}
          </h3>

          {/* Address snippet */}
          <p className="text-xs text-brand-text-secondary line-clamp-1">
            {workspace.address}
          </p>

          {/* Core Specs Grid */}
          <div className="pt-3 border-t border-brand-border flex items-center space-x-4 text-xs text-brand-text-secondary">
            <div className="flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-brand-accent" />
              <span>Hingga {workspace.capacity} Orang</span>
            </div>
            <div className="w-1.5 h-1.5 bg-brand-accent/60 rounded-full"></div>
            <div>
              <span>AC • Fast Wi-Fi</span>
            </div>
          </div>
        </div>

        {/* Pricing and Action CTA */}
        <div className="pt-4 mt-4 border-t border-brand-border flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-brand-text-secondary uppercase tracking-widest font-semibold leading-none">
              Tarif Mulai
            </span>
            <div className="flex items-baseline space-x-0.5 mt-1">
              <span className="text-base font-bold text-brand-primary font-sans">
                {formatPrice(workspace.pricePerHour)}
              </span>
              <span className="text-xs text-brand-text-secondary">/jam</span>
            </div>
          </div>

          <button
            id={`book-btn-${workspace.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(workspace);
            }}
            className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary/95 hover:scale-[1.02] text-white text-xs font-semibold tracking-wide rounded-xl shadow-sm transition-all cursor-pointer"
          >
            Detail & Pesan
          </button>
        </div>
      </div>
    </div>
  );
}
