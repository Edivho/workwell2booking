/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Workspace } from '../types';

export const WORKSPACES: Workspace[] = [
  {
    id: 'ws-1',
    name: 'The Glasshouse Oasis',
    coffeeShop: 'Kopi Kenangan Heritage',
    city: 'Jakarta Selatan',
    address: 'Senopati No. 12, Kebayoran Baru, Jakarta Selatan',
    rating: 4.9,
    reviewsCount: 124,
    pricePerHour: 45000,
    capacity: 15,
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['High-speed Wi-Fi', 'Power Outlet', 'Ergonomic Chairs', 'Free Flow Water', 'Air Conditioner', 'Indoor Garden'],
    operatingHours: '08:00 - 22:00',
    description: 'Sebuah area glasshouse yang sangat estetik di jantung Senopati. Dikelilingi tanaman hijau subur dengan pencahayaan alami yang melimpah, sangat cocok untuk fokus mendalam atau meeting semi-formal. Menyediakan ketenangan di tengah hiruk-pikuk kota.',
    isAvailable: true,
    category: 'featured',
    logo: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'ws-2',
    name: 'Minimalist Loft Workspace',
    coffeeShop: 'Giyanti Coffee Roastery',
    city: 'Jakarta Pusat',
    address: 'Jl. Surabaya No. 20, Menteng, Jakarta Pusat',
    rating: 4.8,
    reviewsCount: 98,
    pricePerHour: 40000,
    capacity: 8,
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Ultra Wi-Fi (200 Mbps)', 'Wireless Charger', 'Quiet Zone', 'Premium Espresso Voucher', 'Air Conditioner'],
    operatingHours: '07:30 - 21:00',
    description: 'Ruang kerja bernuansa industrial modern dengan kayu hangat di Menteng. Didesain khusus bagi para kreator dan profesional yang menyukai ketenangan dan kopi bercita rasa tinggi langsung dari pemanggang lokal.',
    isAvailable: true,
    category: 'popular',
    logo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'ws-3',
    name: 'Coastal Bamboo Lounge',
    coffeeShop: 'Anomali Coffee Sanur',
    city: 'Bali',
    address: 'Jl. Danau Tamblingan No. 45, Sanur, Bali',
    rating: 4.9,
    reviewsCount: 156,
    pricePerHour: 35000,
    capacity: 20,
    images: [
      'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Outdoor Workspace', 'Ocean View', 'Power Outlets', 'Coconut Water on Arrival', 'Whiteboard'],
    operatingHours: '08:00 - 20:00',
    description: 'Bekerja dengan hembusan angin laut Sanur yang menyegarkan. Konstruksi bambu premium ber-AC dan area semi-outdoor menyuguhkan suasana kerja yang rileks namun sangat produktif bagi digital nomads.',
    isAvailable: true,
    category: 'featured',
    logo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'ws-4',
    name: 'Modernist Library Corner',
    coffeeShop: 'Common Grounds',
    city: 'Surabaya',
    address: 'Graha Famili, Blok N-1, Wiyung, Surabaya',
    rating: 4.7,
    reviewsCount: 64,
    pricePerHour: 38000,
    capacity: 12,
    images: [
      'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Printers & Scanners', 'Ergonomic Desk', 'Phone Booth', 'AC', 'Free Specialty Tea'],
    operatingHours: '07:00 - 22:00',
    description: 'Sudut tenang bergaya perpustakaan modern dengan partisi akustik reduksi suara. Pilihan terbaik di Surabaya Barat untuk fokus menulis, coding, atau analisis data komparatif tanpa distraksi.',
    isAvailable: true,
    category: 'nearby',
    logo: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'ws-5',
    name: 'Pine Forest Attic Room',
    coffeeShop: 'Armor Kopi Dago',
    city: 'Bandung',
    address: 'Jl. Bukit Pakar Utara No. 10, Dago Atas, Bandung',
    rating: 4.8,
    reviewsCount: 142,
    pricePerHour: 30000,
    capacity: 6,
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Mountain Breeze', 'Warm Fireplace Decor', 'High Wi-Fi', 'Local Snack Platter', 'Whiteboard'],
    operatingHours: '09:00 - 21:00',
    description: 'Ruang kerja loteng yang hangat dengan pemandangan langsung ke hutan pinus Dago yang asri. Udara sejuk pegunungan tanpa memerlukan AC konvensional akan melipatgandakan kreativitas dan fokus kerja Anda.',
    isAvailable: true,
    category: 'promo',
    promoText: 'Diskon 25% Hari Ini',
    logo: 'https://images.unsplash.com/photo-1447078806655-40579c2520d6?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'ws-6',
    name: 'Sleek Executive Board',
    coffeeShop: 'One Half Coffee',
    city: 'Jakarta Selatan',
    address: 'Jl. Gandaria I No. 45, Kebayoran Baru, Jakarta Selatan',
    rating: 4.9,
    reviewsCount: 75,
    pricePerHour: 60000,
    capacity: 10,
    images: [
      'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['65" Meeting TV Screen', 'Conferencing Mic', 'High-Speed LAN', 'Dedicated Server Cabin', 'Air Conditioner', 'Free Snack Box'],
    operatingHours: '08:00 - 21:00',
    description: 'Ruang kerja premium bergaya modern minimalist monokrom di Gandaria. Dilengkapi fasilitas konferensi video tingkat tinggi, ideal untuk meeting manajemen puncak atau workshop tim kecil.',
    isAvailable: true,
    category: 'popular',
    logo: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'ws-7',
    name: 'Chic Terrace Coworking',
    coffeeShop: 'Blue Doors Cafe',
    city: 'Bandung',
    address: 'Jl. Alkateri No. 2, Braga, Bandung',
    rating: 4.7,
    reviewsCount: 89,
    pricePerHour: 28000,
    capacity: 12,
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Outdoor Canopy', 'Braga Heritage Vibe', 'Fast Wi-Fi', 'Espresso Shot Voucher', 'Plug Ports'],
    operatingHours: '07:00 - 20:00',
    description: 'Rasakan atmosfer bersejarah Braga dari teras kerja yang asri. Dirancang dengan sentuhan art deco khas Bandung dipadukan dengan kenyamanan modern, Blue Doors memberikan suasana kerja yang tak terlupakan.',
    isAvailable: true,
    category: 'promo',
    promoText: 'Hemat 15% Jam Pagi',
    logo: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'ws-8',
    name: 'Industrial Vault Space',
    coffeeShop: 'Kalyan Coffee',
    city: 'Jakarta Selatan',
    address: 'Jl. Barito II No. 19, Kebayoran Baru, Jakarta Selatan',
    rating: 4.8,
    reviewsCount: 110,
    pricePerHour: 50000,
    capacity: 14,
    images: [
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Soundproof Booth', 'Ergonomic Standing Desks', 'AC', 'Fresh Brew Filter Coffee', 'Magnetic Board'],
    operatingHours: '08:00 - 22:00',
    description: 'Ruang kerja berkubah tersembunyi dengan beton terekspos yang estetik dan tenang. Sempurna untuk kolaborasi tim tingkat tinggi, brainstorming kreatif, atau sesi penulisan intensif di Barito.',
    isAvailable: false,
    category: 'nearby',
    logo: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=120&h=120&q=80'
  }
];
