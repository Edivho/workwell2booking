/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Workspace {
  id: string;
  name: string;
  coffeeShop: string;
  city: string;
  address: string;
  rating: number;
  reviewsCount: number;
  pricePerHour: number;
  capacity: number;
  images: string[];
  amenities: string[];
  operatingHours: string;
  description: string;
  isAvailable: boolean;
  category: 'popular' | 'nearby' | 'featured' | 'promo';
  promoText?: string;
  logo?: string;
}

export interface Booking {
  id: string;
  workspaceId: string;
  workspaceName: string;
  coffeeShop: string;
  workspaceImage: string;
  date: string;
  startTime: string;
  durationHours: number;
  guestsCount: number;
  paymentMethod: 'qris' | 'bank_transfer' | 'e_wallet';
  totalPrice: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  createdAt?: string;
  renterName?: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  subscription?: {
    type: 'weekly' | 'monthly';
    activeUntil: string;
    quotaHours: number;
    coffeeVouchers: number;
  };
}
