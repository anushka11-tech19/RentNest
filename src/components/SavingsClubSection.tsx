import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PiggyBank, TrendingDown, ArrowRight, CheckCircle2, Shield, Sparkles, RefreshCw, Luggage } from 'lucide-react';

interface ComparisonItem {
  name: string;
  buyPrice: number;
  monthlyRent: number;
  resaleAfterCollege: number;
}

const COMPARISON_ITEMS: ComparisonItem[] = [
  {
    name: 'Scientific Graphing Calculator',
    buyPrice: 1695,
    monthlyRent: 180,
    resaleAfterCollege: 400
  },
  {
    name: 'Personal Room Air Cooler (Hostel)',
    buyPrice: 5490,
    monthlyRent: 320,
    resaleAfterCollege: 1200
  },
  {
    name: 'ANC Noise Cancelling Headphones',
    buyPrice: 5999,
    monthlyRent: 360,
    resaleAfterCollege: 1500
  },
  {
    name: 'Electric Kettle & Induction Combo',
    buyPrice: 4200,
    monthlyRent: 260,
    resaleAfterCollege: 900
  },
  {
    name: '24" UltraSharp Coding Monitor',
    buyPrice: 15999,
    monthlyRent: 480,
    resaleAfterCollege: 4500
  }
];

export const SavingsClubSection: React.FC = () => {
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const [months, setMonths] = useState(4); // Default 1 semester = 4 months

  const item = COMPARISON_ITEMS[selectedItemIndex];
  const rentTotal = item.monthlyRent * months;
  const buyTotal = item.buyPrice;
  const netSaved = Math.max(0, buyTotal - rentTotal);
  const savedPercent = Math.round((netSaved / buyTotal) * 100);

  return (
    <section id="savings-club" className="py-16 sm:py-24 bg-[#0E382B] text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-[#059669]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#144A39] border border-[#2D6A54] text-xs font-semibold text-[#A7F3D0] mb-4">
            <PiggyBank className="w-4 h-4 text-[#34D399]" />
            <span>The Student Savings Club</span>
            <span className="text-[#4E806D]">·</span>
            <span>Smart College Economics</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Stop Burning Money on Gear You Only Need for a Semester
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#B2CCC0] leading-relaxed">
            See how much cash stays in your bank account when you rent from verified peers instead of buying brand new equipment.
          </p>
        </div>

        {/* Interactive Calculator Bento Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-6 bg-[#144A39]/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#23604A] flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#34D399] mb-3">
                Step 1: Choose Common College Gear
              </div>
              <div className="grid grid-cols-1 gap-2.5 mb-6">
                {COMPARISON_ITEMS.map((comp, idx) => (
                  <button
                    key={comp.name}
                    type="button"
                    onClick={() => setSelectedItemIndex(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between ${
                      selectedItemIndex === idx
                        ? 'bg-[#1C5E47] border-[#34D399] text-white font-bold shadow-md shadow-black/20'
                        : 'bg-[#103E30] border-[#1D513F] text-[#C5DDD1] hover:bg-[#164D3C]'
                    }`}
                  >
                    <span>{comp.name}</span>
                    <span className="text-[11px] font-mono text-[#8DE2BA] tabular-nums">
                      ₹{comp.monthlyRent}/mo
                    </span>
                  </button>
                ))}
              </div>

              {/* Duration Slider */}
              <div className="pt-4 border-t border-[#23604A]">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#34D399] mb-2">
                  <span>Step 2: Rental Duration</span>
                  <span className="text-white text-sm font-extrabold">
                    {months === 1 ? '1 Month (Mid-Sems)' : months === 4 ? '4 Months (1 Semester)' : '9 Months (Academic Year)'}
                  </span>
                </div>

                <div className="flex gap-2 mb-3">
                  {[1, 4, 9].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                        months === m
                          ? 'bg-[#34D399] text-[#0E382B] border-[#34D399]'
                          : 'bg-[#103E30] border-[#1D513F] text-[#C5DDD1] hover:text-white'
                      }`}
                    >
                      {m === 1 ? '1 Mo' : m === 4 ? '1 Semester' : 'Full Year'}
                    </button>
                  ))}
                </div>

                <input
                  type="range"
                  min="1"
                  max="9"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full accent-[#34D399] bg-[#0E382B] rounded-lg cursor-pointer h-2"
                />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#23604A] text-xs text-[#9BB9AC] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
              <span>Includes zero-deductible damage buffer and instant student returns.</span>
            </div>
          </div>

          {/* Right Column: Dynamic Savings Result Showcase */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#1C5E47] to-[#124233] rounded-3xl p-6 sm:p-8 border border-[#34D399]/40 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <PiggyBank className="w-48 h-48 text-[#A7F3D0]" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#A7F3D0]">
                  Real Savings Breakdown
                </span>
                <span className="px-3 py-1 rounded-full bg-[#34D399] text-[#0E382B] font-black text-xs">
                  {savedPercent}% SAVED
                </span>
              </div>

              <div className="space-y-4">
                {/* Cost to Buy Card */}
                <div className="bg-[#0E382B]/60 rounded-2xl p-4 border border-[#2D6A54] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#A5C2B4]">Buying Brand New (Retail)</div>
                    <div className="text-xs text-[#809E91] mt-0.5">High upfront + heavy depreciation</div>
                  </div>
                  <div className="text-2xl font-bold text-[#F87171] tabular-nums">
                    ₹{buyTotal.toLocaleString()}
                  </div>
                </div>

                {/* Cost to Rent on RentNest */}
                <div className="bg-[#0E382B]/80 rounded-2xl p-4 border border-[#34D399]/40 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#A7F3D0]">Renting on RentNest ({months} mo)</div>
                    <div className="text-xs text-[#809E91] mt-0.5">Pay only for the months you study</div>
                  </div>
                  <div className="text-2xl font-bold text-[#34D399] tabular-nums">
                    ₹{rentTotal.toLocaleString()}
                  </div>
                </div>

                {/* Animated Comparison Bar */}
                <div className="pt-2">
                  <div className="flex justify-between text-xs font-semibold text-[#B8D3C6] mb-1.5">
                    <span>Rent vs Buy Ratio</span>
                    <span>₹{netSaved.toLocaleString()} stays in your UPI</span>
                  </div>
                  <div className="w-full h-3 bg-[#0E382B] rounded-full overflow-hidden flex">
                    <motion.div
                      className="h-full bg-[#34D399]"
                      initial={{ width: '20%' }}
                      animate={{ width: `${Math.min(100, Math.round((rentTotal / buyTotal) * 100))}%` }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="h-full bg-emerald-800/40 flex-1" />
                  </div>
                </div>
              </div>

              {/* Big Highlight Net Saved */}
              <div className="mt-6 p-5 rounded-2xl bg-[#0E382B] border border-[#34D399]/50 text-center">
                <div className="text-xs font-bold uppercase tracking-wider text-[#A7F3D0]">
                  Your Pocket Retains
                </div>
                <div className="text-4xl sm:text-5xl font-black text-white tabular-nums tracking-tight mt-1">
                  ₹{netSaved.toLocaleString()}
                </div>
                <div className="text-xs text-[#8BAAA0] mt-1">
                  Enough for 2 months of campus canteen meals, book prints & coffee!
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#23604A] flex items-center justify-between">
              <span className="text-xs text-[#A5C2B4]">Ready to stop overspending?</span>
              <a
                href="#trending"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#34D399] hover:text-white transition-colors"
              >
                <span>Browse Student Rentals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Core Why-Renting-Wins Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#144A39]/60 border border-[#23604A]">
            <div className="w-10 h-10 rounded-xl bg-[#34D399]/15 text-[#34D399] flex items-center justify-center mb-4">
              <TrendingDown className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Zero Resale Drama</h3>
            <p className="text-xs text-[#A5C2B4] mt-2 leading-relaxed">
              No posting on college WhatsApp groups at 2 AM trying to sell a half-broken kettle at 80% loss before vacating.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#144A39]/60 border border-[#23604A]">
            <div className="w-10 h-10 rounded-xl bg-[#34D399]/15 text-[#34D399] flex items-center justify-center mb-4">
              <Luggage className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Travel Light Home</h3>
            <p className="text-xs text-[#A5C2B4] mt-2 leading-relaxed">
              Hand the gear back to a junior before you board your train or flight. Never pay extra baggage on flights for dorm gear.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#144A39]/60 border border-[#23604A]">
            <div className="w-10 h-10 rounded-xl bg-[#34D399]/15 text-[#34D399] flex items-center justify-center mb-4">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Swap as Semesters Change</h3>
            <p className="text-xs text-[#A5C2B4] mt-2 leading-relaxed">
              Need a graphing calculator this semester and an air cooler next semester? Swap gear anytime without commitment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
