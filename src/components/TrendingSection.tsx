import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Flame, Sparkles } from 'lucide-react';
import { RentalProduct } from '../types/rental';
import { ProductCard } from './ProductCard';

interface TrendingSectionProps {
  products: RentalProduct[];
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedCampus: string;
  wishlistIds: string[];
  onToggleWishlist: (product: RentalProduct) => void;
  onRentClick: (product: RentalProduct, durationType: 'day' | 'week' | 'month') => void;
  onQuickView: (product: RentalProduct) => void;
}

const CATEGORIES = [
  'All Items',
  'Study & Tech',
  'Hostel Kitchen',
  'Room Living',
  'Travel & Essentials'
];

export const TrendingSection: React.FC<TrendingSectionProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  selectedCampus,
  wishlistIds,
  onToggleWishlist,
  onRentClick,
  onQuickView
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 340;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchCat = activeCategory === 'All Items' || p.category === activeCategory;
    const matchCampus = selectedCampus === 'All Campuses' || p.campus.includes(selectedCampus.split('(')[0].trim());
    return matchCat && matchCampus;
  });

  return (
    <section id="trending" className="py-14 sm:py-20 bg-[#FAF7F2] border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#059669] mb-2">
              <Flame className="w-4 h-4 text-[#E11D48]" />
              <span>Campus Marketplace</span>
              <span className="text-[#9DB0A7]">·</span>
              <span className="text-[#5B7168]">{selectedCampus}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E382B]">
              Trending Near Your Campus
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4D635A]">
              Tested and verified student essentials available for instant pickup today.
            </p>
          </div>

          {/* Navigation Scroll Buttons */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="p-2.5 rounded-xl border border-[#D9D1C2] bg-white hover:bg-[#F2ECE1] text-[#0E382B] shadow-xs active:scale-95 transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="p-2.5 rounded-xl border border-[#D9D1C2] bg-white hover:bg-[#F2ECE1] text-[#0E382B] shadow-xs active:scale-95 transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-[#0E382B] text-white shadow-sm'
                  : 'bg-[#EFEAE0] hover:bg-[#E5DFD4] text-[#344840]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Horizontally Scrolling Product Carousel */}
        {filteredProducts.length > 0 ? (
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-6 pt-2 no-scrollbar snap-x snap-mandatory scroll-smooth"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="w-[285px] sm:w-[320px] shrink-0 snap-start"
              >
                <ProductCard
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onRentClick={onRentClick}
                  onQuickView={onQuickView}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-2xl border border-[#E2DAD0] my-4">
            <p className="text-base font-bold text-[#0E382B]">No items found matching this filter</p>
            <p className="text-xs text-[#6B7D75] mt-1">
              Try switching your campus or category filter to discover nearby gear.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('All Items')}
              className="mt-4 px-4 py-2 text-xs font-bold bg-[#0E382B] text-white rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
