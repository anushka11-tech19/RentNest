import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Moon, UtensilsCrossed, GraduationCap, Home, Check, ArrowRight } from 'lucide-react';
import { ROOM_BUNDLES } from '../data/mockData';
import { RoomBundle } from '../types/rental';

interface RoomBundlesSectionProps {
  onRentBundle: (bundle: RoomBundle) => void;
}

export const RoomBundlesSection: React.FC<RoomBundlesSectionProps> = ({ onRentBundle }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Moon':
        return <Moon className="w-5 h-5 text-[#34D399]" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-5 h-5 text-[#34D399]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#34D399]" />;
      default:
        return <Home className="w-5 h-5 text-[#34D399]" />;
    }
  };

  return (
    <section id="room-bundles" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#059669] mb-2">
              <Sparkles className="w-4 h-4 text-[#059669]" />
              <span>Curated Hostel Living</span>
              <span className="text-[#9DB0A7]">·</span>
              <span className="text-[#5B7168]">Instant Setup</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E382B]">
              Your Room, Your Rules
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4D635A] max-w-2xl">
              Turn an empty 10x10 hostel or PG cubicle into your dream study suite with 1-click curated student bundles.
            </p>
          </div>

          <div className="hidden sm:block text-right">
            <span className="text-xs font-semibold text-[#667D73]">Bundle Discount</span>
            <div className="text-lg font-black text-[#0E382B]">Up to 89% vs Buying New</div>
          </div>
        </div>

        {/* Bundle Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ROOM_BUNDLES.map((bundle) => (
            <motion.div
              key={bundle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DAD0] shadow-sm hover:shadow-xl hover:shadow-[#0E382B]/8 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#EBF7F2] border border-[#BDE8D6] flex items-center justify-center">
                      {getIcon(bundle.iconName)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0E382B]">{bundle.title}</h3>
                      <p className="text-xs text-[#52655E]">{bundle.tagline}</p>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#EBF7F2] text-[#0E382B] text-xs font-bold whitespace-nowrap">
                    Save {bundle.savedPercentage}%
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#4E625A] mb-6 leading-relaxed">
                  {bundle.description}
                </p>

                {/* Items included checklist */}
                <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#EBE4D8] mb-6 space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#70847B]">
                    Included in this Starter Kit:
                  </div>
                  {bundle.items.map((it, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-[#1D3028]">
                      <div className="w-4 h-4 rounded-full bg-[#34D399]/20 text-[#059669] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="font-semibold">{it}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing & CTA */}
              <div className="pt-4 border-t border-[#EAE3D6] flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-[#71847C] font-medium">
                    Retail value: <span className="line-through">₹{bundle.buyNewPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#0E382B] tabular-nums">
                      ₹{bundle.monthlyPrice}
                    </span>
                    <span className="text-xs font-semibold text-[#5F736B]">/month</span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onRentBundle(bundle)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E382B] hover:bg-[#144A39] text-[#A7F3D0] text-xs sm:text-sm font-bold shadow-sm transition-all"
                >
                  <span>Rent This Kit</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
