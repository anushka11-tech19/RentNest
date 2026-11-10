import React from 'react';
import { motion } from 'motion/react';
import { X, ShoppingBag, MapPin, Calendar, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ActiveBooking } from '../types/rental';

interface BookingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: ActiveBooking[];
}

export const BookingsDrawer: React.FC<BookingsDrawerProps> = ({
  isOpen,
  onClose,
  bookings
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
              <div className="w-8 h-8 rounded-lg bg-[#EBF7F2] text-[#059669] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#0E382B]">My Campus Rentals</h3>
                <p className="text-xs text-[#6B7D75]">{bookings.length} active reservations</p>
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

          {/* Bookings list */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DFD4] space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <img
                      src={booking.product.image}
                      alt={booking.product.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{booking.status}</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#0E382B] truncate">{booking.product.title}</h4>
                      <p className="text-[11px] text-[#5C7168] mt-0.5">
                        Duration: {booking.durationDays} Days · Starts {booking.startDate}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E8E1D5] text-xs space-y-1 text-[#4F635B]">
                    <div className="flex items-center gap-1 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-[#059669]" />
                      <span className="font-semibold text-[#0E382B] truncate">{booking.pickupLocation}</span>
                    </div>
                    <div className="flex justify-between items-baseline pt-1 text-[11px]">
                      <span>Rental + Refundable Deposit</span>
                      <span className="font-black text-[#0E382B] text-xs tabular-nums">
                        ₹{booking.totalPrice + booking.deposit}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center text-[#73857D]">
                <ShoppingBag className="w-10 h-10 stroke-[1.5] mb-2 opacity-40" />
                <p className="text-sm font-bold text-[#0E382B]">No active rentals</p>
                <p className="text-xs mt-1">Book everyday essentials for your room with instant campus handover.</p>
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
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
