import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Coins, PlusCircle, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, HeartHandshake } from 'lucide-react';
import { HostelEarningsChart } from './HostelEarningsChart';

interface LenderSectionProps {
  onOpenListItemModal: () => void;
}

export const LenderSection: React.FC<LenderSectionProps> = ({ onOpenListItemModal }) => {
  const [itemsCount, setItemsCount] = useState(2);
  const [gearType, setGearType] = useState<'study' | 'kitchen' | 'tech'>('tech');

  // Estimate monthly earnings
  const rateMultiplier = gearType === 'tech' ? 1200 : gearType === 'kitchen' ? 650 : 450;
  const estimatedMonthly = itemsCount * rateMultiplier;

  return (
    <section id="lender-hub" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0E382B] via-[#144A39] to-[#0E382B] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          {/* Background decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#10B981]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#34D399]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Value Prop */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#185341] border border-[#2B735B] text-xs font-semibold text-[#A7F3D0] mb-4">
                <Coins className="w-4 h-4 text-[#34D399]" />
                <span>Student Lender Program</span>
                <span className="text-[#598E7B]">·</span>
                <span>Zero Commission</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Have Something Unused in Your Hostel Room?
              </h2>

              <p className="mt-4 text-base sm:text-lg text-[#B4CCC1] leading-relaxed max-w-xl">
                Got a scientific calculator from last semester, an iron you barely use, or a spare monitor? Rent it safely to verified batchmates and pay for your weekend outings.
              </p>

              {/* 3 Trust pillars */}
              <div className="mt-6 space-y-3 max-w-lg">
                <div className="flex items-center gap-3 text-sm text-[#D7E8E0]">
                  <div className="w-5 h-5 rounded-full bg-[#34D399]/20 text-[#34D399] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span>Security deposit held in escrow until safe return</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#D7E8E0]">
                  <div className="w-5 h-5 rounded-full bg-[#34D399]/20 text-[#34D399] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span>100% verified campus peers (college email & student ID mandatory)</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#D7E8E0]">
                  <div className="w-5 h-5 rounded-full bg-[#34D399]/20 text-[#34D399] flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-3.5 h-3.5" />
                  </div>
                  <span>Direct doorstep or hostel mess handshake — no courier packaging</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenListItemModal}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#34D399] hover:bg-[#25B880] text-[#0E382B] text-sm font-extrabold shadow-lg shadow-[#34D399]/20 transition-all group"
                >
                  <PlusCircle className="w-5 h-5 transition-transform duration-200 group-hover:rotate-90" />
                  <span>List Your Item in 2 Minutes</span>
                </motion.button>
                <span className="text-xs text-[#8BAAA0]">Free listing · Zero hidden fees</span>
              </div>
            </div>

            {/* Right Column: Interactive Earning Estimator */}
            <div className="lg:col-span-5 bg-[#0E382B]/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#2A6E56] shadow-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A7F3D0] mb-2">
                Interactive Earning Estimator
              </div>
              <h3 className="text-lg font-bold text-white mb-4">
                How much could your dormant gear earn?
              </h3>

              {/* Gear type selection */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <button
                  type="button"
                  onClick={() => setGearType('tech')}
                  className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                    gearType === 'tech'
                      ? 'bg-[#34D399] text-[#0E382B] border-[#34D399]'
                      : 'bg-[#154636] border-[#225745] text-[#C4DDD1]'
                  }`}
                >
                  Tech & Display
                </button>
                <button
                  type="button"
                  onClick={() => setGearType('kitchen')}
                  className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                    gearType === 'kitchen'
                      ? 'bg-[#34D399] text-[#0E382B] border-[#34D399]'
                      : 'bg-[#154636] border-[#225745] text-[#C4DDD1]'
                  }`}
                >
                  Kitchen/Cooler
                </button>
                <button
                  type="button"
                  onClick={() => setGearType('study')}
                  className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                    gearType === 'study'
                      ? 'bg-[#34D399] text-[#0E382B] border-[#34D399]'
                      : 'bg-[#154636] border-[#225745] text-[#C4DDD1]'
                  }`}
                >
                  Study & Calc
                </button>
              </div>

              {/* Items slider */}
              <div className="mb-6">
                <div className="flex justify-between text-xs text-[#9BB9AC] mb-2">
                  <span>Number of unused items:</span>
                  <span className="font-bold text-white text-sm">{itemsCount} items</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={itemsCount}
                  onChange={(e) => setItemsCount(Number(e.target.value))}
                  className="w-full accent-[#34D399] bg-[#144A39] rounded-lg cursor-pointer h-2"
                />
              </div>

              {/* Result card */}
              <div className="bg-[#124233] rounded-2xl p-4 border border-[#2D735B] text-center">
                <div className="text-[11px] font-semibold uppercase text-[#A7F3D0]">
                  Estimated Monthly Extra Pocket Money
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white tabular-nums tracking-tight mt-1">
                  ₹{estimatedMonthly.toLocaleString()}
                  <span className="text-xs text-[#87A89A] font-medium"> /month</span>
                </div>
                <div className="text-[11px] text-[#7EA092] mt-1">
                  Covers chai, mess extras, Netflix and weekend outings!
                </div>
              </div>
            </div>
          </div>

          {/* Recharts Data Visualization: Potential Earnings by Hostel */}
          <HostelEarningsChart />
        </div>
      </div>
    </section>
  );
};
