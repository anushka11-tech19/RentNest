import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Plus, Upload, Check, Sparkles, MapPin, DollarSign } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RentalProduct } from '../types/rental';
import { CAMPUS_LIST } from '../data/mockData';

interface ListItemModalProps {
  onClose: () => void;
  onItemAdded: (newProduct: RentalProduct) => void;
}

const SAMPLE_PHOTO_PRESETS = [
  {
    name: 'Scientific Calculator',
    url: '/src/assets/images/product_casio_calculator_1794287789211.jpg',
    category: 'Study & Tech' as const,
    suggestedDaily: 25,
    suggestedWeekly: 90
  },
  {
    name: 'Electric Kettle',
    url: '/src/assets/images/product_electric_kettle_1794287790502.jpg',
    category: 'Hostel Kitchen' as const,
    suggestedDaily: 30,
    suggestedWeekly: 110
  },
  {
    name: 'LED Desk Lamp',
    url: '/src/assets/images/product_study_lamp_1794287790111.jpg',
    category: 'Room Living' as const,
    suggestedDaily: 20,
    suggestedWeekly: 75
  },
  {
    name: 'ANC Headphones',
    url: '/src/assets/images/product_wireless_headphones_1794287790384.jpg',
    category: 'Study & Tech' as const,
    suggestedDaily: 50,
    suggestedWeekly: 190
  }
];

export const ListItemModal: React.FC<ListItemModalProps> = ({ onClose, onItemAdded }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Study & Tech' | 'Hostel Kitchen' | 'Room Living' | 'Travel & Essentials'>('Study & Tech');
  const [tagline, setTagline] = useState('');
  const [dailyPrice, setDailyPrice] = useState(25);
  const [weeklyPrice, setWeeklyPrice] = useState(90);
  const [securityDeposit, setSecurityDeposit] = useState(300);
  const [campus, setCampus] = useState(CAMPUS_LIST[1] || 'IIT Delhi (Hauz Khas)');
  const [hostelBlock, setHostelBlock] = useState('Nilgiri Hostel, Room 108');
  const [selectedImage, setSelectedImage] = useState(SAMPLE_PHOTO_PRESETS[0].url);
  const [lenderName, setLenderName] = useState('Aditi Nair');
  const [department, setDepartment] = useState('Computer Science (3rd Yr)');

  const handleSelectPreset = (preset: typeof SAMPLE_PHOTO_PRESETS[0]) => {
    setTitle(preset.name);
    setCategory(preset.category);
    setSelectedImage(preset.url);
    setDailyPrice(preset.suggestedDaily);
    setWeeklyPrice(preset.suggestedWeekly);
    setSecurityDeposit(preset.suggestedDaily * 10);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProduct: RentalProduct = {
      id: `prod-custom-${Date.now()}`,
      title: title || 'Student Room Essential',
      category: category as any,
      tagline: tagline || 'Clean, tested and ready for campus peer rental',
      description: 'Lent out directly from my hostel room. Verified student condition.',
      dailyPrice: Number(dailyPrice),
      weeklyPrice: Number(weeklyPrice),
      monthlyPrice: Number(weeklyPrice) * 3,
      retailPrice: Number(securityDeposit) * 4,
      securityDeposit: Number(securityDeposit),
      image: selectedImage,
      campus: campus,
      hostelBlock: hostelBlock,
      availability: 'Available Today',
      isPopular: true,
      rating: 5.0,
      lender: {
        name: lenderName,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
        rating: 5.0,
        reviewsCount: 1,
        department: department,
        hostel: hostelBlock.split(',')[0],
        verified: true,
        responseTime: 'Under 10 mins'
      },
      specs: ['Verified by Campus Peer', 'Clean & Functional', 'Same-Day Handshake']
    };

    confetti({
      particleCount: 140,
      spread: 80,
      origin: { y: 0.5 }
    });

    onItemAdded(newProduct);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#DCD5C8] overflow-hidden my-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#14221D] shadow-sm transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 bg-[#FAF7F2] border-b border-[#E8E1D5]">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF7F2] text-[11px] font-bold text-[#059669] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Turn Dorm Gear Into Passive Income</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#0E382B]">List Your Item on RentNest</h2>
          <p className="text-xs text-[#52655E] mt-0.5">
            100% peer-to-peer · Zero listing commission · Direct campus handshakes
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
          {step === 1 ? (
            <>
              {/* Quick Preset Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-2">
                  Quick Select Common Campus Gear (or enter custom)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_PHOTO_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        title === preset.name
                          ? 'border-[#059669] bg-[#EBF7F2]'
                          : 'border-[#E2DAD0] bg-[#FAF7F2] hover:bg-[#F2ECE1]'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div className="truncate">
                        <div className="text-xs font-bold text-[#0E382B] truncate">{preset.name}</div>
                        <div className="text-[10px] text-[#697B73]">₹{preset.suggestedDaily}/day</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Item Title */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                  Item Title & Brand
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Casio Scientific Calculator fx-991CW"
                  className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                />
              </div>

              {/* Category */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                >
                  <option value="Study & Tech">Study & Tech</option>
                  <option value="Hostel Kitchen">Hostel Kitchen</option>
                  <option value="Room Living">Room Living</option>
                  <option value="Travel & Essentials">Travel & Essentials</option>
                </select>
              </div>

              {/* Tagline / Catchy note */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                  Catchy Note for Batchmates
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Used for 1 mid-sem only, pristine condition with box"
                  className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  disabled={!title}
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-xl bg-[#0E382B] text-[#A7F3D0] text-xs font-bold hover:bg-[#144A39] transition-all disabled:opacity-50"
                >
                  Next: Pricing & Campus →
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Step 2: Pricing & Location */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                    Daily Rate (₹)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="500"
                    value={dailyPrice}
                    onChange={(e) => setDailyPrice(Number(e.target.value))}
                    className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                    Weekly Rate (₹)
                  </label>
                  <input
                    type="number"
                    min="30"
                    max="2000"
                    value={weeklyPrice}
                    onChange={(e) => setWeeklyPrice(Number(e.target.value))}
                    className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                  Refundable Security Deposit (₹)
                </label>
                <input
                  type="number"
                  min="100"
                  max="5000"
                  value={securityDeposit}
                  onChange={(e) => setSecurityDeposit(Number(e.target.value))}
                  className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                />
                <span className="text-[10px] text-[#6E8078] mt-1 block">
                  RentNest holds this in student escrow to protect your item against damages.
                </span>
              </div>

              {/* Campus Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                  Campus
                </label>
                <select
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                >
                  {CAMPUS_LIST.filter((c) => c !== 'All Campuses').map((camp) => (
                    <option key={camp} value={camp}>
                      {camp}
                    </option>
                  ))}
                </select>
              </div>

              {/* Hostel Block */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                  Hostel / PG Location
                </label>
                <input
                  type="text"
                  required
                  value={hostelBlock}
                  onChange={(e) => setHostelBlock(e.target.value)}
                  placeholder="e.g. Nilgiri Hostel Block A, Room 304"
                  className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                />
              </div>

              {/* Student Name */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={lenderName}
                    onChange={(e) => setLenderName(e.target.value)}
                    className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#465952] block mb-1.5">
                    Department & Year
                  </label>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full text-xs font-semibold bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl p-3 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
                  />
                </div>
              </div>

              {/* Earnings preview */}
              <div className="p-3 bg-[#EBF7F2] rounded-xl border border-[#BDE8D6] text-center text-xs">
                <span className="font-bold text-[#0E382B]">Estimated Monthly Income: </span>
                <span className="font-black text-[#059669] text-sm tabular-nums">
                  ₹{Number(weeklyPrice) * 3} / month
                </span>
              </div>

              <div className="pt-2 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#576B63] hover:text-[#0E382B]"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-black shadow-md transition-all"
                >
                  Publish Campus Listing
                </button>
              </div>
            </>
          )}
        </form>
      </motion.div>
    </div>
  );
};
