import React, { useState } from 'react';
import { Sparkles, Heart, PlusCircle, MapPin, ChevronDown, ShoppingBag } from 'lucide-react';
import { CAMPUS_LIST } from '../data/mockData';

interface NavbarProps {
  selectedCampus: string;
  onSelectCampus: (campus: string) => void;
  wishlistCount: number;
  bookingsCount: number;
  onOpenWishlist: () => void;
  onOpenBookings: () => void;
  onOpenListItemModal: () => void;
  onOpenCalendar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  selectedCampus,
  onSelectCampus,
  wishlistCount,
  bookingsCount,
  onOpenWishlist,
  onOpenBookings,
  onOpenListItemModal,
  onOpenCalendar
}) => {
  const [campusDropdownOpen, setCampusDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8E1D5] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#0E382B] whitespace-nowrap shrink-0 group"
          >
            <span className="w-9 h-9 rounded-xl bg-[#0E382B] text-[#A7F3D0] flex items-center justify-center font-black text-lg shadow-sm transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <span className="text-xl font-bold tracking-tight text-[#0E382B]">
              Rent<span className="text-[#059669]">Nest</span>
            </span>
          </a>

          {/* Zone 2: Navigation Links (Clean single-line text links) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#44554E]">
            <a href="#trending" className="hover:text-[#0E382B] transition-colors whitespace-nowrap shrink-0">
              Trending
            </a>
            <a
              href="#rental-calendar"
              onClick={(e) => {
                const el = document.getElementById('rental-calendar');
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="hover:text-[#0E382B] transition-colors whitespace-nowrap shrink-0 font-semibold text-[#059669]"
            >
              Rental Calendar
            </a>
            <a href="#savings-club" className="hover:text-[#0E382B] transition-colors whitespace-nowrap shrink-0">
              Savings Club
            </a>
            <a href="#room-bundles" className="hover:text-[#0E382B] transition-colors whitespace-nowrap shrink-0">
              Room Bundles
            </a>
            <a href="#lender-hub" className="hover:text-[#0E382B] transition-colors whitespace-nowrap shrink-0">
              Lender Hub
            </a>
            <a href="#how-it-works" className="hover:text-[#0E382B] transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
          </nav>

          {/* Zone 3: Campus Switcher + Wishlist + Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Campus dropdown */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setCampusDropdownOpen(!campusDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0E382B] bg-[#EFEAE0] hover:bg-[#E5DFD4] rounded-lg border border-[#D9D1C2] transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#059669]" />
                <span className="max-w-[140px] truncate">{selectedCampus}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60 ml-0.5" />
              </button>

              {campusDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#E2DAD0] py-2 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#73827B]">
                    Select Your Campus
                  </div>
                  {CAMPUS_LIST.map((campus) => (
                    <button
                      key={campus}
                      type="button"
                      onClick={() => {
                        onSelectCampus(campus);
                        setCampusDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-center justify-between ${
                        selectedCampus === campus
                          ? 'bg-[#EBF7F2] text-[#0E382B] font-semibold'
                          : 'text-[#30413A] hover:bg-[#F7F5F0]'
                      }`}
                    >
                      <span className="truncate">{campus}</span>
                      {selectedCampus === campus && (
                        <span className="w-2 h-2 rounded-full bg-[#059669]"></span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative p-2 text-[#2D3F37] hover:text-[#0E382B] hover:bg-[#EFEAE0] rounded-lg transition-colors"
              title="Saved items"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'text-[#E11D48] fill-[#E11D48]' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E11D48] text-white text-[10px] font-bold flex items-center justify-center animate-scaleIn">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Bookings / Rentals Button */}
            <button
              type="button"
              onClick={onOpenBookings}
              className="relative p-2 text-[#2D3F37] hover:text-[#0E382B] hover:bg-[#EFEAE0] rounded-lg transition-colors"
              title="My active rentals"
              aria-label="Active Bookings"
            >
              <ShoppingBag className="w-5 h-5" />
              {bookingsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#059669] text-white text-[10px] font-bold flex items-center justify-center animate-scaleIn">
                  {bookingsCount}
                </span>
              )}
            </button>

            {/* Primary Action Button */}
            <button
              type="button"
              onClick={onOpenListItemModal}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#0E382B] hover:bg-[#154E3D] active:scale-[0.98] rounded-xl shadow-sm transition-all whitespace-nowrap shrink-0 group"
            >
              <PlusCircle className="w-4 h-4 text-[#A7F3D0] transition-transform duration-200 group-hover:rotate-90" />
              <span>List Your Item</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#2D3F37] hover:bg-[#EFEAE0] rounded-lg"
              aria-label="Open navigation menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E8E1D5] py-4 space-y-2">
            <div className="px-2 pb-2">
              <label className="text-xs font-semibold text-[#667770] block mb-1">Campus</label>
              <select
                value={selectedCampus}
                onChange={(e) => onSelectCampus(e.target.value)}
                className="w-full text-xs font-medium bg-[#EFEAE0] border border-[#D9D1C2] rounded-lg p-2 text-[#0E382B]"
              >
                {CAMPUS_LIST.map((campus) => (
                  <option key={campus} value={campus}>
                    {campus}
                  </option>
                ))}
              </select>
            </div>
            <a
              href="#trending"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#2D3F37] hover:bg-[#EFEAE0] rounded-lg"
            >
              Trending Nearby
            </a>
            <a
              href="#savings-club"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#2D3F37] hover:bg-[#EFEAE0] rounded-lg"
            >
              The Student Savings Club
            </a>
            <a
              href="#room-bundles"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#2D3F37] hover:bg-[#EFEAE0] rounded-lg"
            >
              Your Room, Your Rules
            </a>
            <a
              href="#lender-hub"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#2D3F37] hover:bg-[#EFEAE0] rounded-lg"
            >
              Have Something Unused?
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#2D3F37] hover:bg-[#EFEAE0] rounded-lg"
            >
              Renting Is This Easy
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
