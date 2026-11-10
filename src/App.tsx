/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrendingSection } from './components/TrendingSection';
import { RentalCalendar } from './components/RentalCalendar';
import { SavingsClubSection } from './components/SavingsClubSection';
import { RoomBundlesSection } from './components/RoomBundlesSection';
import { LenderSection } from './components/LenderSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Footer } from './components/Footer';
import { RentModal } from './components/RentModal';
import { ListItemModal } from './components/ListItemModal';
import { QuickViewModal } from './components/QuickViewModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { BookingsDrawer } from './components/BookingsDrawer';
import { Chatbot } from './components/Chatbot';
import { ToastContainer, ToastMessage } from './components/Toast';
import { Tag, Sparkles } from 'lucide-react';
import { INITIAL_PRODUCTS } from './data/mockData';
import { RentalProduct, RoomBundle, ActiveBooking } from './types/rental';

export default function App() {
  const [products, setProducts] = useState<RentalProduct[]>(INITIAL_PRODUCTS);
  const [selectedCampus, setSelectedCampus] = useState<string>('All Campuses');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All Items');

  // Wishlist state
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-calc-01', 'prod-kettle-02']);

  // Active bookings state (pre-seeded with 1 active rental for rich instant preview)
  const [bookings, setBookings] = useState<ActiveBooking[]>([
    {
      id: 'book-seed-01',
      product: INITIAL_PRODUCTS[0],
      durationDays: 7,
      startDate: 'Yesterday',
      totalPrice: 60,
      deposit: 200,
      pickupLocation: 'Nilgiri Hostel Common Hall',
      status: 'Active'
    }
  ]);

  // Modals state
  const [rentingProduct, setRentingProduct] = useState<RentalProduct | null>(null);
  const [initialRentDuration, setInitialRentDuration] = useState<'day' | 'week' | 'month'>('day');
  const [quickViewProduct, setQuickViewProduct] = useState<RentalProduct | null>(null);
  const [isListItemModalOpen, setIsListItemModalOpen] = useState(false);
  const [isWishlistDrawerOpen, setIsWishlistDrawerOpen] = useState(false);
  const [isBookingsDrawerOpen, setIsBookingsDrawerOpen] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [calendarTargetProduct, setCalendarTargetProduct] = useState<RentalProduct | null>(null);

  // Toast notification state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (title: string, description?: string, type: 'success' | 'wishlist' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: RentalProduct) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast('Removed from Wishlist', product.title, 'wishlist');
        return prev.filter((id) => id !== product.id);
      } else {
        showToast('Saved to Wishlist!', product.title, 'wishlist');
        return [...prev, product.id];
      }
    });
  };

  // Open rent modal
  const handleRentClick = (product: RentalProduct, durationType: 'day' | 'week' | 'month' = 'day') => {
    setInitialRentDuration(durationType);
    setRentingProduct(product);
  };

  // Open calendar
  const handleOpenCalendar = (product?: RentalProduct) => {
    if (product) {
      setCalendarTargetProduct(product);
      setIsCalendarModalOpen(true);
    } else {
      const el = document.getElementById('rental-calendar');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        setIsCalendarModalOpen(true);
      }
    }
  };

  // Open rent modal from floating essential item
  const handleSelectProductById = (productId: string) => {
    const match = products.find((p) => p.id === productId);
    if (match) {
      handleRentClick(match, 'day');
    }
  };

  // Rent bundle
  const handleRentBundle = (bundle: RoomBundle) => {
    const bundleProduct: RentalProduct = {
      id: bundle.id,
      title: bundle.title,
      category: 'Room Living',
      tagline: bundle.tagline,
      description: bundle.description,
      dailyPrice: Math.round(bundle.monthlyPrice / 25),
      weeklyPrice: Math.round(bundle.monthlyPrice / 4),
      monthlyPrice: bundle.monthlyPrice,
      retailPrice: bundle.buyNewPrice,
      securityDeposit: 400,
      image: '/src/assets/images/hero_student_room_1794287788175.jpg',
      campus: selectedCampus === 'All Campuses' ? 'IIT Delhi (Hauz Khas)' : selectedCampus,
      hostelBlock: 'Direct Room Handover',
      availability: 'Available Today',
      rating: 4.98,
      lender: {
        name: 'RentNest Campus Concierge',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
        rating: 4.99,
        reviewsCount: 140,
        department: 'Campus Operations',
        hostel: 'Student Activity Center',
        verified: true,
        responseTime: 'Instant'
      },
      specs: bundle.items
    };
    handleRentClick(bundleProduct, 'month');
  };

  // Confirm booking
  const handleConfirmRental = (bookingDetails: {
    product: RentalProduct;
    durationDays: number;
    startDate: string;
    totalPrice: number;
    deposit: number;
    pickupLocation: string;
  }) => {
    const newBooking: ActiveBooking = {
      id: `booking-${Date.now()}`,
      product: bookingDetails.product,
      durationDays: bookingDetails.durationDays,
      startDate: bookingDetails.startDate,
      totalPrice: bookingDetails.totalPrice,
      deposit: bookingDetails.deposit,
      pickupLocation: bookingDetails.pickupLocation,
      status: 'Confirmed'
    };

    setBookings((prev) => [newBooking, ...prev]);
    showToast(
      'Rental Confirmed!',
      `Handshake pass generated for ${bookingDetails.product.title}. See details in your bookings.`,
      'success'
    );
  };

  // Add new item from seller modal
  const handleItemAdded = (newProduct: RentalProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    setIsListItemModalOpen(false);
    showToast(
      'Item Published Live!',
      `${newProduct.title} is now visible to students at ${newProduct.campus}`,
      'success'
    );
  };

  // Filter products by search query if typed
  const displayedProducts = searchQuery
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.specs.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
          p.campus.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#14221D] flex flex-col font-sans selection:bg-[#34D399] selection:text-[#0E382B]">
      {/* Top Student Promo Bar */}
      <div className="bg-[#0E382B] text-white py-2 px-4 text-center text-xs font-medium border-b border-[#1C5E47] flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
        <span>
          <strong>Exam Season Special:</strong> Prices decreased across all items! Apply coupon{' '}
          <span className="font-mono font-bold text-[#34D399] bg-[#144A39] px-2 py-0.5 rounded-md">
            CAMPUS20
          </span>{' '}
          for extra 20% off on the Rental Calendar!
        </span>
      </div>

      {/* Navigation Top Bar */}
      <Navbar
        selectedCampus={selectedCampus}
        onSelectCampus={(camp) => {
          setSelectedCampus(camp);
          showToast('Campus Updated', `Switched view to ${camp}`, 'info');
        }}
        wishlistCount={wishlistIds.length}
        bookingsCount={bookings.length}
        onOpenWishlist={() => setIsWishlistDrawerOpen(true)}
        onOpenBookings={() => setIsBookingsDrawerOpen(true)}
        onOpenListItemModal={() => setIsListItemModalOpen(true)}
        onOpenCalendar={() => handleOpenCalendar()}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section with Interactive Student Room & Floating Essentials */}
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCampus={selectedCampus}
          onSelectProductById={handleSelectProductById}
          onQuickCategoryClick={(cat) => {
            setActiveCategory(cat);
            const el = document.getElementById('trending');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 2. Trending Near Your Campus (Horizontally scrolling carousel) */}
        <TrendingSection
          products={displayedProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          selectedCampus={selectedCampus}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onRentClick={handleRentClick}
          onQuickView={(prod) => setQuickViewProduct(prod)}
        />

        {/* 3. Interactive Rental Calendar (Exact dates, duration discounts, exam milestones) */}
        <RentalCalendar
          product={products[0]}
          onSelectDates={(startDate, endDate, totalDays, finalPrice) => {
            handleRentClick(products[0], 'day');
          }}
        />

        {/* 4. The Student Savings Club (Interactive Rent vs. Buy calculator) */}
        <SavingsClubSection />

        {/* 5. Your Room, Your Rules (Hostel & PG Starter Kits) */}
        <RoomBundlesSection onRentBundle={handleRentBundle} />

        {/* 6. Have Something Unused? (Student Lender Hub with Earning Estimator) */}
        <LenderSection onOpenListItemModal={() => setIsListItemModalOpen(true)} />

        {/* 7. Renting Is This Easy (4-Step Animated Process) */}
        <HowItWorksSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Chatbot Concierge ("NestBot") with Gemini API backend */}
      <Chatbot
        products={products}
        onOpenRentModal={(prod) => handleRentClick(prod, 'day')}
        onOpenCalendar={(prod) => handleOpenCalendar(prod)}
      />

      {/* Interactive Rent Modal */}
      {rentingProduct && (
        <RentModal
          product={rentingProduct}
          initialDurationType={initialRentDuration}
          onClose={() => setRentingProduct(null)}
          onConfirmRental={handleConfirmRental}
        />
      )}

      {/* Standalone Rental Calendar Modal */}
      {isCalendarModalOpen && (
        <RentalCalendar
          product={calendarTargetProduct || products[0]}
          isModal={true}
          onClose={() => setIsCalendarModalOpen(false)}
          onSelectDates={(startDate, endDate, totalDays, finalPrice) => {
            setIsCalendarModalOpen(false);
            if (calendarTargetProduct || products[0]) {
              handleRentClick(calendarTargetProduct || products[0], 'day');
            }
          }}
        />
      )}

      {/* Quick View Product Specs Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onRentClick={(prod) => handleRentClick(prod, 'day')}
        />
      )}

      {/* List an Item Modal */}
      {isListItemModalOpen && (
        <ListItemModal
          onClose={() => setIsListItemModalOpen(false)}
          onItemAdded={handleItemAdded}
        />
      )}

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistDrawerOpen}
        onClose={() => setIsWishlistDrawerOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={(id) => handleToggleWishlist(products.find((p) => p.id === id)!)}
        onRentClick={(prod) => handleRentClick(prod, 'day')}
      />

      {/* Bookings / Rentals Drawer */}
      <BookingsDrawer
        isOpen={isBookingsDrawerOpen}
        onClose={() => setIsBookingsDrawerOpen(false)}
        bookings={bookings}
      />

      {/* Micro-Interaction Toast Alerts */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}
