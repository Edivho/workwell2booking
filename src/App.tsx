/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Workspace, Booking as BookingType } from './types';
import { WORKSPACES } from './data/workspaces';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Explore from './pages/Explore';
import Detail from './pages/Detail';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import QRSuccess from './pages/QRSuccess';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  // Navigation Routing State
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(null);

  // User Profile Session State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // Active Search Query State
  const [searchFilters, setSearchFilters] = useState({
    city: '',
    date: new Date().toISOString().split('T')[0],
    guests: 1
  });

  // Current Booking Wizard State
  const [bookingForm, setBookingForm] = useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    durationHours: 2,
    guestsCount: 1,
    renterName: ''
  });

  // All Bookings Database State (Synchronized to LocalStorage)
  const [bookings, setBookings] = useState<BookingType[]>([]);
  const [lastBookingId, setLastBookingId] = useState<string>('');
  
  // Workspaces state (initialized with WORKSPACES and cached in LocalStorage)
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);

  // All Registered Accounts State
  const [accounts, setAccounts] = useState<UserProfile[]>([]);

  // 1. Initial State Loading from LocalStorage on Mount
  useEffect(() => {
    // Load stateful workspaces list
    const storedWorkspaces = localStorage.getItem('work_well_workspaces');
    if (storedWorkspaces) {
      setWorkspaces(JSON.parse(storedWorkspaces));
    } else {
      localStorage.setItem('work_well_workspaces', JSON.stringify(WORKSPACES));
      setWorkspaces(WORKSPACES);
    }

    // Load registered accounts list
    const storedAccounts = localStorage.getItem('work_well_accounts');
    let initialAccounts: UserProfile[] = [];
    if (storedAccounts) {
      initialAccounts = JSON.parse(storedAccounts);
      setAccounts(initialAccounts);
    } else {
      initialAccounts = [
        {
          fullName: 'Edivho Wijaya',
          email: 'edivho01@gmail.com',
          phone: '+62 812-3456-7890',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
        },
        {
          fullName: 'Budi Santoso',
          email: 'budi.santoso@email.com',
          phone: '+62 813-9876-5432',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
        },
        {
          fullName: 'Siti Aminah',
          email: 'siti.aminah@email.com',
          phone: '+62 857-1122-3344',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
        }
      ];
      localStorage.setItem('work_well_accounts', JSON.stringify(initialAccounts));
      setAccounts(initialAccounts);
    }

    // A. Pre-authenticate default premium user for instant interactive experience
    const storedUser = localStorage.getItem('work_well_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    } else {
      const defaultUser = initialAccounts.find(acc => acc.email === 'edivho01@gmail.com') || initialAccounts[0];
      localStorage.setItem('work_well_user', JSON.stringify(defaultUser));
      setCurrentUser(defaultUser);
    }

    // B. Pre-populate beautiful mock history if empty
    const storedBookings = localStorage.getItem('work_well_bookings');
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    } else {
      const defaultBookings: BookingType[] = [
        {
          id: 'WW-98412',
          workspaceId: 'ws-1',
          workspaceName: 'The Glasshouse Oasis',
          coffeeShop: 'Kopi Kenangan Heritage',
          workspaceImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
          date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
          startTime: '10:00',
          durationHours: 3,
          guestsCount: 2,
          paymentMethod: 'qris',
          totalPrice: 135000,
          status: 'upcoming'
        },
        {
          id: 'WW-85710',
          workspaceId: 'ws-3',
          workspaceName: 'Coastal Bamboo Lounge',
          coffeeShop: 'Anomali Coffee Sanur',
          workspaceImage: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
          date: new Date(Date.now() - 259200000).toISOString().split('T')[0], // 3 days ago
          startTime: '09:00',
          durationHours: 4,
          guestsCount: 1,
          paymentMethod: 'e_wallet',
          totalPrice: 140000,
          status: 'completed'
        },
        {
          id: 'WW-54129',
          workspaceId: 'ws-5',
          workspaceName: 'Pine Forest Attic Room',
          coffeeShop: 'Armor Kopi Dago',
          workspaceImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
          date: new Date(Date.now() - 1296000000).toISOString().split('T')[0], // 15 days ago
          startTime: '14:00',
          durationHours: 2,
          guestsCount: 4,
          paymentMethod: 'bank_transfer',
          totalPrice: 60000,
          status: 'cancelled'
        }
      ];
      localStorage.setItem('work_well_bookings', JSON.stringify(defaultBookings));
      setBookings(defaultBookings);
    }
  }, []);

  // 2. Session Auth Action Triggers
  const handleLoginSuccess = (user: UserProfile) => {
    localStorage.setItem('work_well_user', JSON.stringify(user));
    setCurrentUser(user);

    // Sync to registered accounts database list
    const storedAccounts = localStorage.getItem('work_well_accounts');
    let currentAccounts: UserProfile[] = storedAccounts ? JSON.parse(storedAccounts) : [];
    if (!currentAccounts.some(acc => acc.email.toLowerCase() === user.email.toLowerCase())) {
      const updatedAccounts = [...currentAccounts, user];
      setAccounts(updatedAccounts);
      localStorage.setItem('work_well_accounts', JSON.stringify(updatedAccounts));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('work_well_user');
    setCurrentUser(null);
    setCurrentPage('home');
  };

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    localStorage.setItem('work_well_user', JSON.stringify(updatedProfile));
    setCurrentUser(updatedProfile);

    // Sync inside registered accounts state
    const updatedAccounts = accounts.map(acc => 
      acc.email.toLowerCase() === currentUser?.email.toLowerCase() ? updatedProfile : acc
    );
    setAccounts(updatedAccounts);
    localStorage.setItem('work_well_accounts', JSON.stringify(updatedAccounts));
  };

  const handleUpdateAccountList = (updatedAccounts: UserProfile[]) => {
    setAccounts(updatedAccounts);
    localStorage.setItem('work_well_accounts', JSON.stringify(updatedAccounts));

    // If current logged-in user details are changed in the list, update session state too
    if (currentUser) {
      const match = updatedAccounts.find(acc => acc.email.toLowerCase() === currentUser.email.toLowerCase());
      if (match) {
        setCurrentUser(match);
        localStorage.setItem('work_well_user', JSON.stringify(match));
      }
    }
  };

  const handleUpdateBooking = (updatedBooking: BookingType) => {
    const updatedBookings = bookings.map((b) => (b.id === updatedBooking.id ? updatedBooking : b));
    setBookings(updatedBookings);
    localStorage.setItem('work_well_bookings', JSON.stringify(updatedBookings));
  };

  // 3. Booking Setup Action Triggers
  const handleInitiateBooking = (details: {
    date: string;
    startTime: string;
    durationHours: number;
    guestsCount: number;
  }) => {
    setBookingForm({
      date: details.date,
      startTime: details.startTime,
      durationHours: details.durationHours,
      guestsCount: details.guestsCount,
      renterName: currentUser?.fullName || ''
    });
  };

  // 4. Payment Finalization Action Trigger
  const handleCompletePayment = (paymentMethod: 'qris' | 'bank_transfer' | 'e_wallet') => {
    if (!selectedWorkspace) return;

    const newBookingId = `WW-${Math.floor(10000 + Math.random() * 90000)}`;
    const subTotal = selectedWorkspace.pricePerHour * bookingForm.durationHours;
    const finalPrice = subTotal + 2500; // Layanan admin

    const newBooking: BookingType = {
      id: newBookingId,
      workspaceId: selectedWorkspace.id,
      workspaceName: selectedWorkspace.name,
      coffeeShop: selectedWorkspace.coffeeShop,
      workspaceImage: selectedWorkspace.images[0],
      date: bookingForm.date,
      startTime: bookingForm.startTime,
      durationHours: bookingForm.durationHours,
      guestsCount: bookingForm.guestsCount,
      paymentMethod: paymentMethod,
      totalPrice: finalPrice,
      status: 'upcoming',
      renterName: bookingForm.renterName || currentUser?.fullName || 'Anonim'
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem('work_well_bookings', JSON.stringify(updatedBookings));

    setLastBookingId(newBookingId);
  };

  // 5. Booking Cancellation Action Trigger
  const handleCancelBooking = (bookingId: string) => {
    const updatedBookings = bookings.map((b) => {
      if (b.id === bookingId) {
        return { ...b, status: 'cancelled' as const };
      }
      return b;
    });
    setBookings(updatedBookings);
    localStorage.setItem('work_well_bookings', JSON.stringify(updatedBookings));
  };

  // 6. Partner branding / logo update action trigger
  const handleUpdateWorkspace = (updated: Workspace) => {
    const updatedList = workspaces.map((ws) => (ws.id === updated.id ? updated : ws));
    setWorkspaces(updatedList);
    localStorage.setItem('work_well_workspaces', JSON.stringify(updatedList));
    if (selectedWorkspace && selectedWorkspace.id === updated.id) {
      setSelectedWorkspace(updated);
    }
  };

  // 7. Router Renderer based on state
  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            setCurrentPage={setCurrentPage}
            setSelectedWorkspace={setSelectedWorkspace}
            setSearchFilters={setSearchFilters}
            workspaces={workspaces}
            currentUser={currentUser}
            onUpdateProfile={handleUpdateProfile}
          />
        );
      case 'explore':
        return (
          <Explore
            setCurrentPage={setCurrentPage}
            setSelectedWorkspace={setSelectedWorkspace}
            searchFilters={searchFilters}
            setSearchFilters={setSearchFilters}
            workspaces={workspaces}
          />
        );
      case 'detail':
        return (
          <Detail
            workspace={selectedWorkspace}
            setCurrentPage={setCurrentPage}
            onInitiateBooking={handleInitiateBooking}
            onUpdateWorkspace={handleUpdateWorkspace}
          />
        );
      case 'booking':
        return (
          <Booking
            workspace={selectedWorkspace}
            setCurrentPage={setCurrentPage}
            bookingForm={bookingForm}
            setBookingForm={setBookingForm}
            onProceedToPayment={() => {}}
          />
        );
      case 'payment':
        return (
          <Payment
            workspace={selectedWorkspace}
            setCurrentPage={setCurrentPage}
            bookingForm={bookingForm}
            onCompletePayment={handleCompletePayment}
          />
        );
      case 'qr-success':
        return (
          <QRSuccess
            workspace={selectedWorkspace}
            setCurrentPage={setCurrentPage}
            bookingForm={bookingForm}
            lastBookingId={lastBookingId}
          />
        );
      case 'my-booking':
        return (
          <MyBookings
            bookings={bookings}
            setCurrentPage={setCurrentPage}
            setSelectedWorkspace={setSelectedWorkspace}
            onCancelBooking={handleCancelBooking}
            onUpdateBooking={handleUpdateBooking}
            workspaces={workspaces}
          />
        );
      case 'profile':
        return (
          <Profile
            currentUser={currentUser}
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
            setCurrentPage={setCurrentPage}
            accounts={accounts}
            onUpdateAccountList={handleUpdateAccountList}
          />
        );
      case 'login':
        return <Login onLoginSuccess={handleLoginSuccess} setCurrentPage={setCurrentPage} />;
      case 'register':
        return <Register onRegisterSuccess={handleLoginSuccess} setCurrentPage={setCurrentPage} />;
      default:
        return (
          <Home
            setCurrentPage={setCurrentPage}
            setSelectedWorkspace={setSelectedWorkspace}
            setSearchFilters={setSearchFilters}
            workspaces={workspaces}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg font-sans antialiased text-brand-text-primary selection:bg-brand-primary/10 selection:text-brand-primary">
      {/* 1. Global Translucent Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* 2. Primary Animated Routing Body Section */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Minimal Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
