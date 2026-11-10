import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Sparkles, Check, Tag, ShieldCheck, ArrowRight, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RentalProduct } from '../types/rental';

interface RentalCalendarProps {
  product?: RentalProduct | null;
  onSelectDates?: (startDate: string, endDate: string, totalDays: number, finalPrice: number) => void;
  onClose?: () => void;
  isModal?: boolean;
}

interface CampusMilestone {
  date: number;
  month: number; // 0-indexed (10 = Nov, 11 = Dec)
  year: number;
  title: string;
  tag: string;
  color: string;
}

const CAMPUS_MILESTONES: CampusMilestone[] = [
  { date: 15, month: 10, year: 2026, title: 'Mid-Sem Exams Start', tag: 'Exam Period', color: 'bg-amber-500' },
  { date: 22, month: 10, year: 2026, title: 'Mid-Sem Exams End', tag: 'Exams Over', color: 'bg-emerald-500' },
  { date: 4, month: 11, year: 2026, title: 'Annual Tech Fest', tag: 'Hackathon', color: 'bg-teal-500' },
  { date: 14, month: 11, year: 2026, title: 'End-Sem Finals Start', tag: 'Finals', color: 'bg-rose-500' },
  { date: 24, month: 11, year: 2026, title: 'Campus Vacating / Break', tag: 'Break', color: 'bg-blue-500' }
];

export const RentalCalendar: React.FC<RentalCalendarProps> = ({
  product,
  onSelectDates,
  onClose,
  isModal = false
}) => {
  // Current view date
  const [currentMonth, setCurrentMonth] = useState(10); // November 2026 (0-indexed: 10 = Nov)
  const [currentYear, setCurrentYear] = useState(2026);

  // Selected date range: using day numbers in current month or absolute timestamps
  const [startDay, setStartDay] = useState<number>(10);
  const [endDay, setEndDay] = useState<number>(17);
  const [hoverDay, setHoverDay] = useState<number | null>(null);

  // Promo code
  const [promoCode, setPromoCode] = useState('CAMPUS20');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  // Default product fallback for standalone calendar viewing
  const activeProduct = product || {
    id: 'calendar-sample',
    title: 'Casio fx-991CW ClassWiz Scientific Calculator',
    dailyPrice: 15,
    weeklyPrice: 60,
    monthlyPrice: 180,
    retailPrice: 1695,
    securityDeposit: 200,
    image: '/src/assets/images/product_casio_calculator_1794287789211.jpg',
    campus: 'IIT Delhi (Hauz Khas)',
    hostelBlock: 'Nilgiri Hostel',
    availability: 'Available Today' as const,
    category: 'Study & Tech' as const,
    tagline: 'Essential for semester calculations',
    description: '',
    rating: 4.9,
    specs: [],
    lender: {
      name: 'Rohan Sharma',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=160&q=80',
      rating: 4.95,
      reviewsCount: 28,
      department: 'Electrical Engg. (3rd Yr)',
      hostel: 'Nilgiri Hostel',
      verified: true,
      responseTime: 'Under 10 mins'
    }
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  // Range calculation
  const totalDays = Math.max(1, endDay - startDay + 1);

  // Automatic duration discounts
  let durationDiscountPercent = 0;
  if (totalDays >= 30) {
    durationDiscountPercent = 25; // 25% off for month or more
  } else if (totalDays >= 14) {
    durationDiscountPercent = 20; // 20% off for 2 weeks
  } else if (totalDays >= 7) {
    durationDiscountPercent = 10; // 10% off for 1 week
  }

  // Base rental calculation
  const basePrice = totalDays * activeProduct.dailyPrice;
  const durationDiscountAmount = Math.round((basePrice * durationDiscountPercent) / 100);
  const afterDurationDiscount = basePrice - durationDiscountAmount;

  // Coupon discount
  const couponDiscountAmount = promoApplied ? Math.round(afterDurationDiscount * 0.2) : 0;
  const finalRentalPrice = Math.max(activeProduct.dailyPrice, afterDurationDiscount - couponDiscountAmount);
  const totalAmountDue = finalRentalPrice + activeProduct.securityDeposit;

  const handleDayClick = (day: number) => {
    if (!startDay || (startDay && endDay)) {
      setStartDay(day);
      setEndDay(day);
    } else if (startDay && !endDay) {
      if (day < startDay) {
        setStartDay(day);
        setEndDay(startDay);
      } else {
        setEndDay(day);
      }
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'CAMPUS20' || promoCode.trim().toUpperCase() === 'FRESHER15') {
      setPromoApplied(true);
      setPromoError('');
      confetti({ particleCount: 60, spread: 50, origin: { y: 0.7 } });
    } else {
      setPromoError('Invalid coupon. Try "CAMPUS20" for 20% student discount!');
    }
  };

  const handlePresetDuration = (days: number) => {
    setStartDay(10);
    setEndDay(Math.min(daysInMonth, 10 + days - 1));
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const formatDateString = (day: number) => {
    return `${day} ${monthNames[currentMonth]} ${currentYear}`;
  };

  const calendarContent = (
    <div className="bg-white rounded-3xl border border-[#E2DAD0] shadow-xl overflow-hidden">
      {/* Header Bar */}
      <div className="p-6 bg-[#0E382B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#185341] border border-[#2B735B] text-[11px] font-bold text-[#A7F3D0] mb-2">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Interactive Rental Calendar</span>
            <span className="text-[#598E7B]">·</span>
            <span>Flexible Dates & Duration Discounts</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">
            Select Your Campus Rental Window
          </h3>
          <p className="text-xs text-[#B2CCC0] mt-0.5">
            Pricing for: <span className="font-bold text-white">{activeProduct.title}</span> (starts at ₹{activeProduct.dailyPrice}/day)
          </p>
        </div>

        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="self-end sm:self-center p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Calendar Grid Area */}
        <div className="lg:col-span-7">
          {/* Month Selector Bar */}
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-base font-extrabold text-[#0E382B]">
              {monthNames[currentMonth]} {currentYear}
            </h4>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevMonth}
                className="p-1.5 rounded-lg border border-[#D9D1C2] hover:bg-[#F2ECE1] text-[#0E382B] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextMonth}
                className="p-1.5 rounded-lg border border-[#D9D1C2] hover:bg-[#F2ECE1] text-[#0E382B] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Duration Presets */}
          <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar text-xs">
            <span className="text-[#657971] font-semibold shrink-0">Presets:</span>
            <button
              type="button"
              onClick={() => handlePresetDuration(3)}
              className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#EFEAE0] text-[#0E382B] font-bold border border-[#E5DFD4] whitespace-nowrap"
            >
              3 Days (Quick Prep)
            </button>
            <button
              type="button"
              onClick={() => handlePresetDuration(7)}
              className="px-3 py-1.5 rounded-lg bg-[#EBF7F2] hover:bg-[#DCF3E9] text-[#0E382B] font-bold border border-[#BDE8D6] whitespace-nowrap"
            >
              7 Days (10% Off)
            </button>
            <button
              type="button"
              onClick={() => handlePresetDuration(14)}
              className="px-3 py-1.5 rounded-lg bg-[#EBF7F2] hover:bg-[#DCF3E9] text-[#0E382B] font-bold border border-[#BDE8D6] whitespace-nowrap"
            >
              14 Days (20% Off)
            </button>
            <button
              type="button"
              onClick={() => handlePresetDuration(30)}
              className="px-3 py-1.5 rounded-lg bg-[#0E382B] text-[#A7F3D0] font-bold whitespace-nowrap"
            >
              1 Month (25% Off)
            </button>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-[#71837B] mb-2">
            <span>Su</span>
            <span>Mo</span>
            <span>Tu</span>
            <span>We</span>
            <span>Th</span>
            <span>Fr</span>
            <span>Sa</span>
          </div>

          {/* Calendar Day Cells */}
          <div className="grid grid-cols-7 gap-1.5">
            {/* Empty offset spaces */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {/* Days in Month */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const isStart = day === startDay;
              const isEnd = day === endDay;
              const isInRange = day >= startDay && day <= endDay;
              const isHovered = hoverDay && day >= startDay && day <= hoverDay && startDay === endDay;
              const milestone = CAMPUS_MILESTONES.find(
                (m) => m.date === day && m.month === currentMonth && m.year === currentYear
              );

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  onMouseEnter={() => setHoverDay(day)}
                  onMouseLeave={() => setHoverDay(null)}
                  className={`relative aspect-square rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center ${
                    isStart || isEnd
                      ? 'bg-[#0E382B] text-white shadow-md shadow-[#0E382B]/20 scale-105 z-10'
                      : isInRange || isHovered
                      ? 'bg-[#A7F3D0]/60 text-[#0E382B] font-extrabold'
                      : 'hover:bg-[#FAF7F2] text-[#14221D]'
                  }`}
                >
                  <span>{day}</span>
                  {milestone && (
                    <span
                      title={milestone.title}
                      className={`w-1.5 h-1.5 rounded-full mt-0.5 ${milestone.color}`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Campus Milestones Legend */}
          <div className="mt-6 pt-4 border-t border-[#E8E1D5] flex flex-wrap gap-4 text-[11px] text-[#556961]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Mid-Sem Exams (Nov 15-22)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              <span>Campus Tech Fest (Dec 4-7)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>Final End-Sems (Dec 14-24)</span>
            </div>
          </div>
        </div>

        {/* Pricing & Reservation Summary Column */}
        <div className="lg:col-span-5 bg-[#FAF7F2] rounded-3xl p-6 border border-[#E5DFD4] flex flex-col justify-between space-y-6">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#059669] mb-1">
              Booking Summary
            </div>
            <h4 className="text-lg font-bold text-[#0E382B]">
              {totalDays} Days Selected
            </h4>
            <div className="text-xs text-[#52655E] mt-0.5">
              From <span className="font-bold text-[#0E382B]">{formatDateString(startDay)}</span> to{' '}
              <span className="font-bold text-[#0E382B]">{formatDateString(endDay)}</span>
            </div>

            {/* Duration discount notice */}
            {durationDiscountPercent > 0 && (
              <div className="mt-3 p-2.5 rounded-xl bg-[#EBF7F2] border border-[#BDE8D6] text-xs font-bold text-[#059669] flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{durationDiscountPercent}% Long-Stay Discount Auto-Applied!</span>
              </div>
            )}

            {/* Interactive Coupon Code Form */}
            <form onSubmit={handleApplyPromo} className="mt-4">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#63776F] block mb-1">
                Student Promo Code
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#059669] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter CAMPUS20"
                    className="w-full text-xs font-bold pl-8 pr-3 py-2 bg-white rounded-xl border border-[#DDD5C7] text-[#0E382B] outline-none uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0E382B] text-white text-xs font-bold hover:bg-[#144A39] transition-colors"
                >
                  {promoApplied ? 'Applied' : 'Apply'}
                </button>
              </div>
              {promoApplied && (
                <p className="text-[11px] font-bold text-[#059669] mt-1 flex items-center gap-1">
                  <Check className="w-3 h-3 stroke-[3]" />
                  <span>20% Student discount coupon applied!</span>
                </p>
              )}
              {promoError && (
                <p className="text-[11px] font-semibold text-[#DC2626] mt-1">{promoError}</p>
              )}
            </form>

            {/* Cost Breakdown */}
            <div className="mt-5 space-y-2 text-xs border-t border-[#E8E1D5] pt-3">
              <div className="flex justify-between text-[#556961]">
                <span>Base Rate ({totalDays} days × ₹{activeProduct.dailyPrice})</span>
                <span className="font-bold text-[#0E382B] tabular-nums">₹{basePrice}</span>
              </div>

              {durationDiscountAmount > 0 && (
                <div className="flex justify-between text-[#059669] font-medium">
                  <span>Duration Discount ({durationDiscountPercent}%)</span>
                  <span className="font-bold tabular-nums">-₹{durationDiscountAmount}</span>
                </div>
              )}

              {couponDiscountAmount > 0 && (
                <div className="flex justify-between text-[#059669] font-medium">
                  <span>Coupon Discount (CAMPUS20)</span>
                  <span className="font-bold tabular-nums">-₹{couponDiscountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-[#556961]">
                <span>Refundable Deposit (Returned on drop-off)</span>
                <span className="font-bold text-[#0E382B] tabular-nums">₹{activeProduct.securityDeposit}</span>
              </div>

              <div className="pt-2 border-t border-[#DDD5C7] flex justify-between items-baseline text-sm font-black text-[#0E382B]">
                <span>Total Payable</span>
                <span className="text-2xl font-black text-[#0E382B] tabular-nums">
                  ₹{totalAmountDue}
                </span>
              </div>
            </div>
          </div>

          {/* Action button */}
          <button
            type="button"
            onClick={() => {
              if (onSelectDates) {
                onSelectDates(formatDateString(startDay), formatDateString(endDay), totalDays, finalRentalPrice);
              }
              if (onClose) onClose();
            }}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#0E382B] hover:bg-[#144A39] text-[#A7F3D0] text-xs sm:text-sm font-extrabold shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Confirm {totalDays}-Day Campus Rental</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl my-8"
        >
          {calendarContent}
        </motion.div>
      </div>
    );
  }

  return (
    <section id="rental-calendar" className="py-16 sm:py-20 bg-[#FAF7F2] border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {calendarContent}
      </div>
    </section>
  );
};
