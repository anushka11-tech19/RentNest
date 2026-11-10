import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Calendar as CalendarIcon, MapPin, ShieldCheck, Check, Sparkles, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RentalProduct } from '../types/rental';

interface RentModalProps {
  product: RentalProduct | null;
  initialDurationType?: 'day' | 'week' | 'month';
  onClose: () => void;
  onConfirmRental: (bookingDetails: {
    product: RentalProduct;
    durationDays: number;
    startDate: string;
    totalPrice: number;
    deposit: number;
    pickupLocation: string;
  }) => void;
}

export const RentModal: React.FC<RentModalProps> = ({
  product,
  initialDurationType = 'day',
  onClose,
  onConfirmRental
}) => {
  if (!product) return null;

  const [mode, setMode] = useState<'preset' | 'calendar'>('preset');
  const [durationType, setDurationType] = useState<'day' | 'week' | 'month'>(initialDurationType);
  const [durationUnits, setDurationUnits] = useState(
    initialDurationType === 'day' ? 3 : initialDurationType === 'week' ? 1 : 1
  );

  // Calendar mode state
  const [calStartDay, setCalStartDay] = useState(10);
  const [calEndDay, setCalEndDay] = useState(17);
  const [calMonth, setCalMonth] = useState(10); // Nov 2026
  const [calYear, setCalYear] = useState(2026);

  // Promo code state
  const [promoCode, setPromoCode] = useState('CAMPUS20');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const [pickupLocation, setPickupLocation] = useState(product.hostelBlock);
  const [verifiedBadgeAccepted, setVerifiedBadgeAccepted] = useState(true);
  const [confirmedBooking, setConfirmedBooking] = useState(false);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Calculate pricing based on mode
  const totalDays =
    mode === 'calendar'
      ? Math.max(1, calEndDay - calStartDay + 1)
      : durationType === 'day'
      ? durationUnits
      : durationType === 'week'
      ? durationUnits * 7
      : durationUnits * 30;

  // Duration discounts
  let durationDiscountPercent = 0;
  if (totalDays >= 30) durationDiscountPercent = 25;
  else if (totalDays >= 14) durationDiscountPercent = 20;
  else if (totalDays >= 7) durationDiscountPercent = 10;

  const baseRentalFee =
    mode === 'calendar'
      ? totalDays * product.dailyPrice
      : durationType === 'day'
      ? product.dailyPrice * durationUnits
      : durationType === 'week'
      ? product.weeklyPrice * durationUnits
      : product.monthlyPrice * durationUnits;

  const durationDiscountAmount = Math.round((baseRentalFee * durationDiscountPercent) / 100);
  const feeAfterDurationDiscount = baseRentalFee - durationDiscountAmount;

  const couponDiscountAmount = promoApplied ? Math.round(feeAfterDurationDiscount * 0.2) : 0;
  const finalRentalFee = Math.max(product.dailyPrice, feeAfterDurationDiscount - couponDiscountAmount);

  const depositFee = product.securityDeposit;
  const totalAmount = finalRentalFee + depositFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'CAMPUS20' || promoCode.trim().toUpperCase() === 'FRESHER15') {
      setPromoApplied(true);
      setPromoError('');
      confetti({ particleCount: 50, spread: 45, origin: { y: 0.6 } });
    } else {
      setPromoError('Use coupon "CAMPUS20" for 20% student discount!');
    }
  };

  const handleConfirm = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    setConfirmedBooking(true);
    onConfirmRental({
      product,
      durationDays: totalDays,
      startDate: mode === 'calendar' ? `${calStartDay} ${monthNames[calMonth]}` : 'Today',
      totalPrice: finalRentalFee,
      deposit: depositFee,
      pickupLocation
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#DCD5C8] overflow-hidden my-8"
      >
        {/* Modal Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#14221D] shadow-sm transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmedBooking ? (
          <div>
            {/* Header */}
            <div className="p-6 bg-[#FAF7F2] border-b border-[#E8E1D5] flex items-center gap-4">
              <img
                src={product.image}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover border border-[#E2DAD0] shadow-xs shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                  {product.category}
                </span>
                <h3 className="text-lg font-bold text-[#0E382B] leading-snug line-clamp-1">
                  {product.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#52655E] mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#059669]" />
                  <span className="truncate">{product.hostelBlock}</span>
                </div>
              </div>
            </div>

            {/* Mode Selector: Standard vs Rental Calendar */}
            <div className="px-6 pt-4 pb-2 bg-white flex items-center gap-2 border-b border-[#F0EBE1]">
              <button
                type="button"
                onClick={() => setMode('preset')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  mode === 'preset'
                    ? 'bg-[#0E382B] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#556961] hover:bg-[#EFEAE0]'
                }`}
              >
                Quick Duration
              </button>
              <button
                type="button"
                onClick={() => setMode('calendar')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  mode === 'calendar'
                    ? 'bg-[#0E382B] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#556961] hover:bg-[#EFEAE0]'
                }`}
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>Rental Calendar</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
              {mode === 'preset' ? (
                <>
                  {/* Preset Duration selector */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-2">
                      Select Rental Term
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setDurationType('day');
                          setDurationUnits(3);
                        }}
                        className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                          durationType === 'day'
                            ? 'bg-[#0E382B] text-white border-[#0E382B]'
                            : 'bg-[#F5F2EB] border-[#E2DAD0] text-[#4A5D56] hover:bg-[#EBE5DB]'
                        }`}
                      >
                        Days (₹{product.dailyPrice}/d)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDurationType('week');
                          setDurationUnits(1);
                        }}
                        className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                          durationType === 'week'
                            ? 'bg-[#0E382B] text-white border-[#0E382B]'
                            : 'bg-[#F5F2EB] border-[#E2DAD0] text-[#4A5D56] hover:bg-[#EBE5DB]'
                        }`}
                      >
                        Weeks (₹{product.weeklyPrice}/wk)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDurationType('month');
                          setDurationUnits(1);
                        }}
                        className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                          durationType === 'month'
                            ? 'bg-[#0E382B] text-white border-[#0E382B]'
                            : 'bg-[#F5F2EB] border-[#E2DAD0] text-[#4A5D56] hover:bg-[#EBE5DB]'
                        }`}
                      >
                        Semester (₹{product.monthlyPrice}/mo)
                      </button>
                    </div>
                  </div>

                  {/* Stepper */}
                  <div className="flex items-center justify-between p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#E5DFD4]">
                    <div>
                      <div className="text-xs font-bold text-[#0E382B]">
                        How many {durationType === 'day' ? 'Days' : durationType === 'week' ? 'Weeks' : 'Months'}?
                      </div>
                      <div className="text-[11px] text-[#637870]">
                        Total span: {totalDays} days on campus
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setDurationUnits(Math.max(1, durationUnits - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-[#D9D1C2] text-[#0E382B] font-bold hover:bg-[#EAE4D9]"
                      >
                        -
                      </button>
                      <span className="text-base font-black text-[#0E382B] tabular-nums min-w-[20px] text-center">
                        {durationUnits}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDurationUnits(durationUnits + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-[#D9D1C2] text-[#0E382B] font-bold hover:bg-[#EAE4D9]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* Compact Rental Calendar View inside modal */
                <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#E5DFD4]">
                  <div className="flex items-center justify-between mb-3 text-xs font-bold text-[#0E382B]">
                    <span>{monthNames[calMonth]} {calYear}</span>
                    <span className="text-[#059669]">{totalDays} days selected</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#71837B] mb-1">
                    <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 30 }).map((_, idx) => {
                      const day = idx + 1;
                      const isStart = day === calStartDay;
                      const isEnd = day === calEndDay;
                      const inRange = day >= calStartDay && day <= calEndDay;

                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => {
                            if (!calStartDay || (calStartDay && calEndDay)) {
                              setCalStartDay(day);
                              setCalEndDay(day);
                            } else {
                              if (day < calStartDay) {
                                setCalStartDay(day);
                                setCalEndDay(calStartDay);
                              } else {
                                setCalEndDay(day);
                              }
                            }
                          }}
                          className={`aspect-square text-[11px] font-bold rounded-lg transition-all ${
                            isStart || isEnd
                              ? 'bg-[#0E382B] text-white font-black'
                              : inRange
                              ? 'bg-[#A7F3D0] text-[#0E382B]'
                              : 'hover:bg-white text-[#14221D]'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 text-[10px] text-[#697E75] text-center">
                    Click to pick start & return dates. Discounts apply automatically for 7+ days.
                  </div>
                </div>
              )}

              {/* Student Coupon Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#059669] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Coupon code (e.g. CAMPUS20)"
                    className="w-full text-xs font-bold pl-8 pr-3 py-2 bg-[#FAF7F2] rounded-xl border border-[#DDD5C7] text-[#0E382B] outline-none uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0E382B] text-white text-xs font-bold hover:bg-[#144A39]"
                >
                  {promoApplied ? 'Applied' : 'Apply Coupon'}
                </button>
              </form>
              {promoApplied && (
                <p className="text-[11px] font-bold text-[#059669] -mt-3 flex items-center gap-1">
                  <Check className="w-3 h-3 stroke-[3]" />
                  <span>20% Student discount coupon applied!</span>
                </p>
              )}
              {promoError && (
                <p className="text-[11px] font-semibold text-[#DC2626] -mt-3">{promoError}</p>
              )}

              {/* Pickup location options */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                  Campus Handshake Spot
                </label>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-2.5 text-[#0E382B] outline-none"
                >
                  <option value={product.hostelBlock}>{product.hostelBlock} (Lender Hostel)</option>
                  <option value="Campus Central Library Lawn">Campus Central Library Lawn</option>
                  <option value="Main Student Center / Canteen">Main Student Center / Canteen</option>
                  <option value="Academic Block Reception">Academic Block Reception</option>
                </select>
              </div>

              {/* Student ID Guarantee checkbox */}
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#354740]">
                <input
                  type="checkbox"
                  checked={verifiedBadgeAccepted}
                  onChange={(e) => setVerifiedBadgeAccepted(e.target.checked)}
                  className="mt-0.5 rounded text-[#059669] focus:ring-[#059669]"
                />
                <span>
                  I agree to show my college student ID during handshake. Refundable security deposit (₹{depositFee}) is returned immediately on hand-back.
                </span>
              </label>

              {/* Cost summary table */}
              <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#E5DFD4] space-y-1.5 text-xs">
                <div className="flex justify-between text-[#556961]">
                  <span>Rental rate ({totalDays} days)</span>
                  <span className="font-bold text-[#0E382B] tabular-nums">₹{baseRentalFee}</span>
                </div>
                {durationDiscountAmount > 0 && (
                  <div className="flex justify-between text-[#059669]">
                    <span>Duration Discount ({durationDiscountPercent}%)</span>
                    <span className="font-bold tabular-nums">-₹{durationDiscountAmount}</span>
                  </div>
                )}
                {couponDiscountAmount > 0 && (
                  <div className="flex justify-between text-[#059669]">
                    <span>Promo Discount (CAMPUS20)</span>
                    <span className="font-bold tabular-nums">-₹{couponDiscountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#556961]">
                  <span>Refundable Security Deposit</span>
                  <span className="font-bold text-[#0E382B] tabular-nums">₹{depositFee}</span>
                </div>
                <div className="pt-2 border-t border-[#DDD5C7] flex justify-between items-baseline text-sm font-extrabold text-[#0E382B]">
                  <span>Total Due at Handshake</span>
                  <span className="text-xl font-black text-[#0E382B] tabular-nums">
                    ₹{totalAmount}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-6 bg-white border-t border-[#E8E1D5] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold text-[#576B63] hover:text-[#0E382B] rounded-xl"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={!verifiedBadgeAccepted}
                onClick={handleConfirm}
                className="flex-1 py-3 px-5 rounded-2xl bg-[#0E382B] hover:bg-[#144A39] text-[#A7F3D0] text-sm font-extrabold shadow-md transition-all disabled:opacity-50"
              >
                Confirm Rental & Get Campus Pass
              </button>
            </div>
          </div>
        ) : (
          /* Booking Confirmation Pass */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#EBF7F2] text-[#059669] flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#059669]">
                Booking Confirmed!
              </span>
              <h3 className="text-2xl font-black text-[#0E382B] mt-1">
                Your Campus Handshake Pass is Ready
              </h3>
              <p className="text-xs text-[#52655E] mt-2 max-w-md mx-auto">
                We have notified {product.lender.name} at {product.hostelBlock}. Show this digital pass when meeting.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-3xl p-5 border-2 border-dashed border-[#BDE8D6] text-left max-w-md mx-auto shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5DFD4]">
                <div>
                  <div className="text-[10px] font-bold uppercase text-[#059669]">Pass ID</div>
                  <div className="text-xs font-mono font-bold text-[#0E382B]">RN-{Math.floor(100000 + Math.random() * 900000)}</div>
                </div>
                <div className="px-2.5 py-0.5 rounded-full bg-[#EBF7F2] text-[#0E382B] text-[10px] font-bold">
                  Active
                </div>
              </div>

              <div className="py-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6C8077]">Item</span>
                  <span className="font-bold text-[#0E382B] text-right truncate max-w-[200px]">{product.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6C8077]">Duration</span>
                  <span className="font-bold text-[#0E382B]">{totalDays} Days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6C8077]">Meeting Spot</span>
                  <span className="font-bold text-[#0E382B]">{pickupLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6C8077]">Lender Contact</span>
                  <span className="font-bold text-[#059669]">{product.lender.name}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E5DFD4] flex items-center justify-between text-xs font-bold text-[#0E382B]">
                <span>Total Amount Paid</span>
                <span className="text-base font-black text-[#0E382B] tabular-nums">₹{totalAmount}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full max-w-md mx-auto py-3 px-4 rounded-xl bg-[#0E382B] hover:bg-[#144A39] text-white text-xs font-bold transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
