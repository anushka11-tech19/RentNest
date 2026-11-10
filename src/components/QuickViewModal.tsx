import React from 'react';
import { motion } from 'motion/react';
import { X, Star, MapPin, ShieldCheck, Check, Clock, ArrowRight } from 'lucide-react';
import { RentalProduct } from '../types/rental';

interface QuickViewModalProps {
  product: RentalProduct | null;
  onClose: () => void;
  onRentClick: (product: RentalProduct) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onRentClick
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#DCD5C8] overflow-hidden my-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#14221D] shadow-sm transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-square md:aspect-auto bg-[#F5F2EB] overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-bold text-[#0E382B]">
              {product.availability}
            </div>
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B7D75] mb-2">
                <span className="font-bold text-[#059669]">{product.category}</span>
                <span>·</span>
                <span className="flex items-center gap-1 font-bold text-[#14221D]">
                  <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                  <span>{product.rating}</span>
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[#0E382B] leading-tight">
                {product.title}
              </h3>

              <div className="flex items-center gap-1 text-xs text-[#697B73] mt-2 mb-4">
                <MapPin className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span className="font-medium">{product.hostelBlock}</span>
              </div>

              <p className="text-xs text-[#4F635B] leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Specs */}
              <div className="space-y-1.5 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#73847C]">
                  Key Specifications:
                </div>
                {product.specs.map((sp, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#2A3C35]">
                    <Check className="w-3.5 h-3.5 text-[#059669]" />
                    <span>{sp}</span>
                  </div>
                ))}
              </div>

              {/* Lender */}
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5] flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={product.lender.avatar}
                    alt={product.lender.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#0E382B] flex items-center gap-1">
                      <span>{product.lender.name}</span>
                      <ShieldCheck className="w-3 h-3 text-[#059669]" />
                    </div>
                    <div className="text-[10px] text-[#6E8078]">{product.lender.department}</div>
                  </div>
                </div>
                <div className="text-[10px] text-[#6E8078] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{product.lender.responseTime}</span>
                </div>
              </div>
            </div>

            {/* Pricing strip and rent CTA */}
            <div className="pt-4 border-t border-[#EDE7DC] flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] text-[#6F8179] font-medium">Starts from</div>
                <div className="text-2xl font-black text-[#0E382B] tabular-nums">
                  ₹{product.dailyPrice}
                  <span className="text-xs font-semibold text-[#6F8179]">/day</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRentClick(product);
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0E382B] hover:bg-[#144A39] text-[#A7F3D0] text-xs font-bold transition-all shadow-sm"
              >
                <span>Proceed to Rent</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
