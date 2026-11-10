import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, ArrowRight, Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { HERO_ROOM_IMAGE } from '../data/mockData';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCampus: string;
  onSelectProductById: (productId: string) => void;
  onQuickCategoryClick: (category: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  selectedCampus,
  onSelectProductById,
  onQuickCategoryClick
}) => {
  const [activeHoverItem, setActiveHoverItem] = useState<string | null>(null);

  // Floating essentials data
  const floatingItems = [
    {
      id: 'prod-calc-01',
      name: 'Scientific Calculator',
      price: '₹15/day',
      image: '/src/assets/images/product_casio_calculator_1794287789211.jpg',
      position: 'top-8 left-4 sm:top-10 sm:left-8',
      speed: 3.2,
      delay: 0,
      yDelta: [0, -14, 0],
      rotateDelta: [-1, 2, -1],
      highlight: 'Exam Approved'
    },
    {
      id: 'prod-kettle-02',
      name: 'Electric Kettle',
      price: '₹18/day',
      image: '/src/assets/images/product_electric_kettle_1794287790502.jpg',
      position: 'top-12 right-4 sm:top-14 sm:right-10',
      speed: 4.1,
      delay: 0.5,
      yDelta: [0, -18, 0],
      rotateDelta: [1, -2, 1],
      highlight: 'Midnight Chai & Maggi'
    },
    {
      id: 'prod-lamp-03',
      name: 'Nordic Study Lamp',
      price: '₹12/day',
      image: '/src/assets/images/product_study_lamp_1794287790111.jpg',
      position: 'bottom-28 left-6 sm:bottom-32 sm:left-12',
      speed: 3.6,
      delay: 1.2,
      yDelta: [0, -12, 0],
      rotateDelta: [-2, 1, -2],
      highlight: 'Warm Amber Glow'
    },
    {
      id: 'prod-headphones-04',
      name: 'Arlo ANC Headphones',
      price: '₹35/day',
      image: '/src/assets/images/product_wireless_headphones_1794287790384.jpg',
      position: 'bottom-16 right-6 sm:bottom-20 sm:right-12',
      speed: 4.5,
      delay: 0.8,
      yDelta: [0, -16, 0],
      rotateDelta: [2, -1, 2],
      highlight: '35dB Noise Cancellation'
    },
    {
      id: 'prod-iron-05',
      name: 'Compact Travel Iron',
      price: '₹12/day',
      image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=300&q=80',
      position: 'top-1/2 left-2 sm:left-4 -translate-y-1/2',
      speed: 3.8,
      delay: 1.5,
      yDelta: [0, -10, 0],
      rotateDelta: [-1, 1, -1],
      highlight: 'Interview Ready'
    },
    {
      id: 'prod-backpack-06',
      name: 'Campus Backpack',
      price: '₹22/day',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=80',
      position: 'top-1/2 right-2 sm:right-4 -translate-y-1/2',
      speed: 4.8,
      delay: 1.8,
      yDelta: [0, -15, 0],
      rotateDelta: [1, -1, 1],
      highlight: 'Weatherproof 28L'
    }
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background soft ambient glowing gradient elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10">
        <div className="absolute top-12 left-1/4 w-96 h-96 bg-[#10B981]/15 rounded-full blur-3xl" />
        <div className="absolute top-24 right-1/4 w-[420px] h-[420px] bg-[#E8DFD0]/60 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Kicker - Anti-slop clean metadata */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF7F2] border border-[#BDE8D6] text-xs font-semibold text-[#0E382B] mb-6 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#059669]" />
            <span>Smart Student Peer-to-Peer Rental Network</span>
            <span className="text-[#899B92] hidden sm:inline">·</span>
            <span className="text-[#059669] hidden sm:inline">Conceived by <strong>Anushka Pandey</strong></span>
          </motion.div>

          {/* Headline - Exact required text */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0E382B] max-w-4xl mx-auto leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Why Buy It When You Can <span className="text-[#059669]">Rent It</span>?
          </motion.h1>

          {/* Subheading - Exact required text */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-lg sm:text-xl text-[#3D524A] max-w-2xl mx-auto leading-relaxed"
            style={{ textWrap: 'balance' }}
          >
            College life gets easier when everything you need is just around the corner.
          </motion.p>

          {/* Search bar & quick filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 w-full max-w-2xl mx-auto"
          >
            <div className="relative flex items-center bg-white rounded-2xl shadow-lg shadow-[#0E382B]/6 border border-[#DDD5C7] p-2 hover:border-[#10B981] transition-all focus-within:ring-2 focus-within:ring-[#10B981]/30">
              <div className="pl-3 pr-2 text-[#73827B]">
                <Search className="w-5 h-5 text-[#059669]" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search calculators, kettles, study lamps, monitors..."
                className="w-full text-sm sm:text-base text-[#14221D] placeholder-[#8A9C94] bg-transparent outline-none py-1.5"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="px-2 text-xs text-[#73827B] hover:text-[#14221D]"
                >
                  Clear
                </button>
              )}
              <a
                href="#trending"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#0E382B] hover:bg-[#144A39] rounded-xl transition-colors shrink-0 ml-2"
              >
                <span>Browse Near Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Quick jump category buttons */}
            <div className="mt-3 flex items-center justify-center flex-wrap gap-2 text-xs">
              <span className="text-[#647970] font-medium">Quick pick:</span>
              {['Study & Tech', 'Hostel Kitchen', 'Room Living', 'Lab & Stationeries'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onQuickCategoryClick(cat)}
                  className="px-2.5 py-1 rounded-md bg-[#EFEAE0] hover:bg-[#E5DFD4] text-[#1D322A] font-semibold transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* HERO VISUAL CANVAS: Interactive Student Room with Floating Essentials */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-12 relative w-full rounded-3xl overflow-hidden border border-[#DED7CA] shadow-2xl shadow-[#0E382B]/10 bg-[#EDE7DC]"
        >
          {/* Main Hero Student Room Photography */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[2.2/1] w-full overflow-hidden">
            <img
              src={HERO_ROOM_IMAGE}
              alt="Cozy sunlit student hostel room with study desk and laptop"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-[0.96] contrast-[1.03]"
            />
            {/* Subtle atmospheric vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E382B]/80 via-[#0E382B]/20 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E382B]/40 via-transparent to-[#0E382B]/40 pointer-events-none" />

            {/* FLOATING EVERYDAY ESSENTIALS WITH DIFFERENT SPEEDS */}
            {floatingItems.map((item) => (
              <motion.div
                key={item.id}
                className={`absolute ${item.position} z-20 cursor-pointer`}
                animate={{
                  y: item.yDelta,
                  rotate: item.rotateDelta
                }}
                transition={{
                  duration: item.speed,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: item.delay
                }}
                whileHover={{ scale: 1.08, zIndex: 30 }}
                onClick={() => onSelectProductById(item.id)}
                onMouseEnter={() => setActiveHoverItem(item.id)}
                onMouseLeave={() => setActiveHoverItem(null)}
              >
                <div className="relative group">
                  {/* Glass Card for the floating essential */}
                  <div className="flex items-center gap-2.5 bg-white/95 backdrop-blur-md p-1.5 pr-3.5 rounded-2xl shadow-xl shadow-black/25 border border-white/80 transition-all duration-300 group-hover:border-[#10B981] group-hover:shadow-[#10B981]/25">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl object-cover shadow-xs"
                    />
                    <div className="text-left">
                      <div className="text-[10px] font-bold text-[#059669] uppercase tracking-wider">
                        {item.highlight}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#0E382B] leading-tight">
                        {item.name}
                      </div>
                      <div className="text-[11px] font-extrabold text-[#14221D] tabular-nums">
                        {item.price}
                      </div>
                    </div>
                  </div>

                  {/* Pulsing indicator tag */}
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#059669]"></span>
                  </span>
                </div>
              </motion.div>
            ))}

            {/* FLOATING LIVE NOTIFICATION CARDS AS REQUESTED */}
            {/* Card 1: Calculator just rented */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -8, 0]
              }}
              transition={{
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                default: { duration: 0.8, delay: 0.6 }
              }}
              className="absolute top-6 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-10 z-20"
            >
              <div className="flex items-center gap-2.5 px-3.5 py-2 bg-[#0E382B]/95 text-white backdrop-blur-md rounded-xl shadow-lg border border-[#34D399]/30 text-xs font-semibold">
                <div className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                <span>A calculator just got rented nearby!</span>
              </div>
            </motion.div>

            {/* Card 2: ₹450 saved this week */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -10, 0]
              }}
              transition={{
                y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                default: { duration: 0.8, delay: 0.8 }
              }}
              className="absolute bottom-6 left-6 sm:left-14 z-20"
            >
              <div className="flex items-center gap-2.5 px-3.5 py-2 bg-[#FAF7F2]/95 text-[#0E382B] backdrop-blur-md rounded-xl shadow-lg border border-[#BDE8D6] text-xs font-semibold">
                <TrendingUp className="w-4 h-4 text-[#059669]" />
                <span>₹450 saved by a student this week!</span>
              </div>
            </motion.div>

            {/* Card 3: New kettle available near campus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: [0, -9, 0]
              }}
              transition={{
                y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 2 },
                default: { duration: 0.8, delay: 1 }
              }}
              className="absolute bottom-6 right-6 sm:right-14 z-20"
            >
              <div className="flex items-center gap-2.5 px-3.5 py-2 bg-[#0E382B]/95 text-white backdrop-blur-md rounded-xl shadow-lg border border-[#34D399]/30 text-xs font-semibold">
                <Zap className="w-4 h-4 text-[#34D399]" />
                <span>New kettle available near your campus!</span>
              </div>
            </motion.div>
          </div>

          {/* Bottom proof strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#D9D1C2] bg-[#FAF7F2] border-t border-[#D9D1C2]">
            <div className="p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#0E382B] tabular-nums">₹14.2 Lakhs</div>
              <div className="text-xs font-medium text-[#687C73] mt-0.5">Total Saved by Students</div>
            </div>
            <div className="p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#0E382B] tabular-nums">3,400+</div>
              <div className="text-xs font-medium text-[#687C73] mt-0.5">Verified Peer Lenders</div>
            </div>
            <div className="p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#0E382B] tabular-nums">15 mins</div>
              <div className="text-xs font-medium text-[#687C73] mt-0.5">Avg Campus Handshake</div>
            </div>
            <div className="p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#059669] tabular-nums">100%</div>
              <div className="text-xs font-medium text-[#687C73] mt-0.5">Deposit Protection Guarantee</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
