import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, MapPin, ShieldCheck, Clock, ArrowRight, Star } from 'lucide-react';
import { RentalProduct } from '../types/rental';

interface ProductCardProps {
  product: RentalProduct;
  isWishlisted: boolean;
  onToggleWishlist: (product: RentalProduct) => void;
  onRentClick: (product: RentalProduct, durationType: 'day' | 'week' | 'month') => void;
  onQuickView: (product: RentalProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onRentClick,
  onQuickView
}) => {
  const [selectedDuration, setSelectedDuration] = useState<'day' | 'week' | 'month'>('day');
  const [imageError, setImageError] = useState(false);

  // Price calculations based on duration
  const currentPrice =
    selectedDuration === 'day'
      ? product.dailyPrice
      : selectedDuration === 'week'
      ? product.weeklyPrice
      : product.monthlyPrice;

  const durationLabel =
    selectedDuration === 'day' ? '/day' : selectedDuration === 'week' ? '/week' : '/month';

  const savingsVsBuy = Math.round(
    ((product.retailPrice - (selectedDuration === 'month' ? product.monthlyPrice * 3 : product.weeklyPrice * 4)) /
      product.retailPrice) *
      100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-white rounded-2xl border border-[#E2DAD0] shadow-sm hover:shadow-xl hover:shadow-[#0E382B]/8 hover:border-[#10B981]/50 transition-all duration-300 overflow-hidden"
    >
      {/* Product Image Area */}
      <div className="relative aspect-[4/3] w-full bg-[#F5F2EB] overflow-hidden">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-108"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#EDE8DE] text-[#0E382B]">
            <div className="w-12 h-12 rounded-xl bg-[#0E382B]/10 flex items-center justify-center mb-2">
              <span className="font-bold text-sm">RentNest</span>
            </div>
            <p className="text-xs font-semibold text-center">{product.title}</p>
          </div>
        )}

        {/* Top Floating Controls */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
          {/* Subtle availability pulse indicator */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#E2DAD0] text-[11px] font-semibold text-[#0E382B]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#059669]"></span>
            </span>
            <span>{product.availability}</span>
          </div>

          {/* Heart micro-interaction button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.8 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className="p-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E2DAD0] text-[#42554E] hover:text-[#E11D48] transition-colors shadow-xs"
          >
            <motion.div
              animate={isWishlisted ? { scale: [1, 1.35, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isWishlisted ? 'fill-[#E11D48] text-[#E11D48]' : ''
                }`}
              />
            </motion.div>
          </motion.button>
        </div>

        {/* Savings tag overlay */}
        {product.isPopular && (
          <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-[#0E382B]/90 backdrop-blur-md text-[10px] font-bold tracking-wide uppercase text-[#A7F3D0]">
            Campus Favorite
          </div>
        )}
      </div>

      {/* Card Content Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata unboxed text with dot separator */}
          <div className="flex items-center gap-2 text-xs text-[#6B7D75] mb-1.5">
            <span className="font-semibold text-[#059669]">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
              <span className="font-bold text-[#14221D]">{product.rating}</span>
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="text-base font-bold text-[#0E382B] group-hover:text-[#059669] transition-colors cursor-pointer leading-snug line-clamp-1"
          >
            {product.title}
          </h3>

          <p className="text-xs text-[#52655E] mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Campus Location */}
          <div className="mt-2.5 flex items-center gap-1 text-[11px] text-[#697B73]">
            <MapPin className="w-3.5 h-3.5 text-[#059669] shrink-0" />
            <span className="truncate font-medium">{product.hostelBlock}</span>
          </div>

          {/* Interactive Duration Tabs */}
          <div className="mt-3.5 flex items-center gap-1 p-1 bg-[#F5F1E9] rounded-lg border border-[#E5DFD4]">
            <button
              type="button"
              onClick={() => setSelectedDuration('day')}
              className={`flex-1 py-1 text-[11px] font-bold rounded-md transition-all ${
                selectedDuration === 'day'
                  ? 'bg-white text-[#0E382B] shadow-xs'
                  : 'text-[#647870] hover:text-[#0E382B]'
              }`}
            >
              Day
            </button>
            <button
              type="button"
              onClick={() => setSelectedDuration('week')}
              className={`flex-1 py-1 text-[11px] font-bold rounded-md transition-all ${
                selectedDuration === 'week'
                  ? 'bg-white text-[#0E382B] shadow-xs'
                  : 'text-[#647870] hover:text-[#0E382B]'
              }`}
            >
              Week
            </button>
            <button
              type="button"
              onClick={() => setSelectedDuration('month')}
              className={`flex-1 py-1 text-[11px] font-bold rounded-md transition-all ${
                selectedDuration === 'month'
                  ? 'bg-white text-[#0E382B] shadow-xs'
                  : 'text-[#647870] hover:text-[#0E382B]'
              }`}
            >
              Month
            </button>
          </div>
        </div>

        {/* Pricing & Rent CTA Area */}
        <div className="mt-4 pt-3.5 border-t border-[#EDE7DC] flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold text-[#6E8078] uppercase">
              Rental Rate
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-[#0E382B] tabular-nums tracking-tight">
                ₹{currentPrice}
              </span>
              <span className="text-xs font-semibold text-[#6E8078]">{durationLabel}</span>
            </div>
          </div>

          {/* Animated Rent Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onRentClick(product, selectedDuration)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0E382B] hover:bg-[#144A39] text-[#A7F3D0] text-xs font-bold shadow-sm transition-all group-hover:bg-[#059669] group-hover:text-white"
          >
            <span>Rent</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
