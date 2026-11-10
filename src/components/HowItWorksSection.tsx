import React from 'react';
import { motion } from 'motion/react';
import { Search, BadgeCheck, Users, RefreshCw, Sparkles, ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';

export const HowItWorksSection: React.FC = () => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Search className="w-6 h-6 text-[#059669]" />;
      case 1:
        return <BadgeCheck className="w-6 h-6 text-[#059669]" />;
      case 2:
        return <Users className="w-6 h-6 text-[#059669]" />;
      default:
        return <RefreshCw className="w-6 h-6 text-[#059669]" />;
    }
  };

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF7F2] border border-[#BDE8D6] text-xs font-semibold text-[#0E382B] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#059669]" />
            <span>Campus Walkthrough</span>
            <span className="text-[#9DB0A7]">·</span>
            <span>Simple 4 Steps</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0E382B]">
            Renting Is This Easy
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4E635A]">
            Designed by university alumni specifically for the speed and trust of campus life.
          </p>
        </div>

        {/* 4 Steps Grid with connecting line effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative bg-white rounded-3xl p-6 border border-[#E2DAD0] shadow-sm hover:shadow-xl hover:shadow-[#0E382B]/6 hover:border-[#10B981]/50 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Step number badge & icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#EBF7F2] border border-[#C6EBDB] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    {getStepIcon(idx)}
                  </div>
                  <span className="text-3xl font-black text-[#D0C7B8] group-hover:text-[#0E382B] transition-colors tabular-nums">
                    {step.step}
                  </span>
                </div>

                <div className="text-[11px] font-bold uppercase tracking-wider text-[#059669] mb-1">
                  {step.tag}
                </div>

                <h3 className="text-lg font-bold text-[#0E382B] mb-2 leading-snug">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#52665F] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EBE1] flex items-center gap-1.5 text-xs font-bold text-[#0E382B] group-hover:text-[#059669] transition-colors">
                <span>Learn more</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
