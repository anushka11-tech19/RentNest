import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { RentalProduct } from '../types/rental';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: RentalProduct[];
  onRemoveFromWishlist: (productId: string) => void;
  onRentClick: (product: RentalProduct) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onRentClick
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="w-screen max-w-md bg-white border-l border-[#E2DAD0] shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#E8E1D5] bg-[#FAF7F2] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FCE7F3] text-[#E11D48] flex items-center justify-center">
                <Heart className="w-4 h-4 fill-[#E11D48]" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#0E382B]">Saved Items</h3>
                <p className="text-xs text-[#6B7D75]">{wishlistProducts.length} essentials bookmarked</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#556960] hover:bg-[#EFEAE0] transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items list */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {wishlistProducts.length > 0 ? (
              wishlistProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E5DFD4] flex items-center justify-between gap-3 hover:border-[#059669] transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#0E382B] truncate">{product.title}</h4>
                    <p className="text-[11px] text-[#647870]">{product.category}</p>
                    <div className="text-xs font-black text-[#0E382B] mt-1 tabular-nums">
                      ₹{product.dailyPrice}<span className="text-[10px] font-normal text-[#647870]">/day</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onRentClick(product);
                      }}
                      className="p-2 rounded-xl bg-[#0E382B] hover:bg-[#144A39] text-[#A7F3D0] text-xs font-bold transition-colors"
                      title="Rent this item"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveFromWishlist(product.id)}
                      className="p-2 text-[#9BA8A2] hover:text-[#E11D48] transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center text-[#73857D]">
                <Heart className="w-10 h-10 stroke-[1.5] mb-2 opacity-40" />
                <p className="text-sm font-bold text-[#0E382B]">No saved items yet</p>
                <p className="text-xs mt-1">Tap the heart on any item card to bookmark it for your campus stay.</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-[#E8E1D5] bg-[#FAF7F2]">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#0E382B] hover:bg-[#144A39] text-white text-xs font-bold transition-colors text-center"
            >
              Continue Exploring
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
