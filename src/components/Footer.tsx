import React from 'react';
import { ShieldCheck, Heart, Sparkles, MapPin } from 'lucide-react';
import { CAMPUS_LIST } from '../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A261D] text-[#BACEC4] border-t border-[#164334]">
      {/* Trust Guarantee Strip */}
      <div className="border-b border-[#164334] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#144A39] text-[#34D399] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">100% Student ID Verified</div>
                <div className="text-[11px] text-[#86A395]">Strict peer-only access with campus credentials</div>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#144A39] text-[#34D399] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Escrow Security Deposit</div>
                <div className="text-[11px] text-[#86A395]">Deposits safely locked until mutual handshake approval</div>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#144A39] text-[#34D399] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Zero Packaging Waste</div>
                <div className="text-[11px] text-[#86A395]">Direct campus handover saving plastic and shipping carbon</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#144A39] text-[#A7F3D0] flex items-center justify-center font-black text-sm">
                R
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Rent<span className="text-[#34D399]">Nest</span>
              </span>
            </div>
            <p className="text-xs text-[#8BAAA0] max-w-sm leading-relaxed">
              Why buy when you can rent? The peer-to-peer student marketplace solving everyday dorm and hostel equipment needs.
            </p>
            <div className="text-[11px] text-[#A7F3D0] font-medium flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Conceived & Created by <strong className="text-white font-bold">Anushka Pandey</strong></span>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Active Campuses
            </div>
            <ul className="space-y-1.5 text-xs text-[#8BAAA0]">
              <li>IIT Delhi (Hauz Khas)</li>
              <li>Delhi University (North Campus)</li>
              <li>BITS Pilani (Pilani Campus)</li>
              <li>Manipal University (MIT Campus)</li>
              <li>VIT Vellore & IIT Bombay</li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Community & Safety
            </div>
            <ul className="space-y-1.5 text-xs text-[#8BAAA0]">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How Peer Verification Works</a></li>
              <li><a href="#savings-club" className="hover:text-white transition-colors">Student Savings Club</a></li>
              <li><a href="#room-bundles" className="hover:text-white transition-colors">Room Starter Kits</a></li>
              <li><a href="#lender-hub" className="hover:text-white transition-colors">Lender Protection Guarantee</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#164334] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#69887C]">
          <div>
            © {new Date().getFullYear()} RentNest. Platform Concept & Architecture by <strong className="text-white">Anushka Pandey</strong>.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Campus Community Guidelines</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Rental</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
