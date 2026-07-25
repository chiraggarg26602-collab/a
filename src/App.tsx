/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, BookOpen, Map, Mail, QrCode, Globe, Printer, Star } from 'lucide-react';
import PassportIdentity from './components/PassportIdentity';
import JourneyMap from './components/JourneyMap';
import LeadershipTrail from './components/LeadershipTrail';
import StickerSkills from './components/StickerSkills';
import InterestsStamps from './components/InterestsStamps';
import BoardingPassGenerator from './components/BoardingPassGenerator';
import { motion } from 'motion/react';

export default function App() {
  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#241c1a] to-[#120e0d] p-3 sm:p-6 md:p-8 flex justify-center items-start overflow-x-hidden font-sans print:p-0 print:bg-white print:block">
      
      {/* Decorative Stamp Icons on background desk (hidden on mobile and print) */}
      <div className="absolute top-10 left-10 text-white/5 rotate-[-15deg] pointer-events-none select-none hidden xl:block">
        <Compass className="w-48 h-48" />
      </div>
      <div className="absolute bottom-10 right-10 text-white/5 rotate-[12deg] pointer-events-none select-none hidden xl:block">
        <Globe className="w-56 h-56" />
      </div>

      {/* Main Leather Binder Frame (Hidden on print) */}
      <div className="max-w-7xl w-full bg-[#3c2f2f] rounded-3xl shadow-2xl p-2 sm:p-5 border-4 border-[#1e1716] relative print:border-0 print:p-0 print:shadow-none print:bg-transparent">
        
        {/* Leather texture overlay */}
        <div className="absolute inset-0 bg-radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.3)_100%) pointer-events-none rounded-3xl print:hidden"></div>
        
        {/* Binder Ring Spine effect for large screens */}
        <div className="absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-8 hidden xl:flex flex-col justify-between items-center pointer-events-none z-30 print:hidden opacity-85">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-8 h-4 rounded-full bg-gradient-to-r from-neutral-500 via-neutral-300 to-neutral-500 border border-neutral-600 shadow-md transform -rotate-12"></div>
          ))}
        </div>

        {/* Floating Print Resume Tool (Hidden on print) */}
        <button
          onClick={triggerPrint}
          className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-vintage-coral hover:bg-vintage-teal text-white p-3 rounded-full shadow-lg border-2 border-vintage-dark font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 transition-all z-40 print:hidden"
          title="Print or Save Resume as PDF"
        >
          <Printer className="w-4 h-4 animate-pulse" />
          <span className="hidden sm:inline">PRINT JOURNAL</span>
        </button>

        {/* The Vintage Paper Journal Sheets */}
        <div className="bg-vintage-cream rounded-2xl border-[8px] sm:border-[12px] border-vintage-mustard shadow-inner p-4 sm:p-8 md:p-10 relative vintage-grid overflow-hidden print:border-0 print:p-0 print:shadow-none print:bg-white">
          
          {/* Subtle paper stains decoration (hidden on print) */}
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-amber-900/5 rounded-full blur-2xl pointer-events-none print:hidden"></div>
          <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-vintage-mustard/5 rounded-full blur-3xl pointer-events-none print:hidden"></div>

          {/* MAIN CONTAINER */}
          <div className="relative z-10 space-y-12 max-w-6xl mx-auto">
            
            {/* 1. Header Hero section */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="border-b-4 border-double border-vintage-dark/30 pb-8 space-y-6"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                
                {/* Left side: Bold text info with teal left border */}
                <div className="border-l-4 border-vintage-teal pl-6 text-left">
                  <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight uppercase text-vintage-dark leading-none">
                    Chirag Garg
                  </h1>
                  <p className="font-sans text-xs sm:text-base uppercase tracking-[0.2em] text-vintage-teal mt-2">
                    Engineer • Explorer • Future Marketer
                  </p>
                </div>

                {/* Right side: Authenticated visa/departure stamp from the design */}
                <div className="flex flex-col items-end opacity-85 hover:opacity-100 select-none shrink-0 transform rotate-[-8deg] hover:rotate-[4deg] hover:scale-110 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 rounded-full cursor-pointer">
                  <div className="border-4 border-vintage-coral rounded-full p-1.5 flex items-center justify-center bg-white/5 backdrop-blur-[0.5px]">
                    <div className="border-2 border-dashed border-vintage-coral rounded-full w-20 h-20 flex flex-col items-center justify-center text-[9px] font-sans font-bold text-center leading-none text-vintage-coral">
                      <span>DEPARTURE</span>
                      <span className="text-sm font-black my-0.5">2026</span>
                      <span>NEW JOURNEY</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Prologue Journal Note */}
              <div className="max-w-2xl mx-auto bg-vintage-sand/50 border border-vintage-dark/15 p-4 rounded-xl relative">
                {/* Ink stamp design behind prologue */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] select-none">
                  <Compass className="w-36 h-36 text-vintage-dark" />
                </div>
                
                <p className="font-serif italic text-vintage-dark/90 text-xs sm:text-sm leading-relaxed text-center relative z-10">
                  "Analytical by training, curious by nature. Bridging the rigorous world of civil engineering (IIT) and field operation logistics (BPCL) with international business strategy (MDI Gurgaon) to engineer compelling brand stories."
                </p>
              </div>
            </motion.div>

            {/* 2. Interactive double-page spread content */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-14 xl:divide-x-2 xl:divide-dashed xl:divide-vintage-dark/20 relative">
              
              {/* LEFT PAGE / COLUMN */}
              <div className="space-y-12">
                
                {/* Stamp Identity Section */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <PassportIdentity />
                </motion.section>

                {/* Suitcase Skills section */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <StickerSkills />
                </motion.section>

                {/* Places I Love Exploring Stamp album */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <InterestsStamps />
                </motion.section>

              </div>

              {/* RIGHT PAGE / COLUMN */}
              <div className="space-y-12 xl:pl-10">
                
                {/* Expedition Route Map */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <JourneyMap />
                </motion.section>

                {/* Leadership Signboards Trail */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <LeadershipTrail />
                </motion.section>

                {/* Custom Boarding Pass generator */}
                <motion.section 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="print:hidden"
                >
                  <BoardingPassGenerator />
                </motion.section>

              </div>

            </div>

            {/* 3. Footer branding detail */}
            <div className="border-t-2 border-vintage-dark/15 pt-6 text-center select-none">
              <p className="font-serif italic text-xs text-vintage-dark/50">
                Designed with a love for discovery & strategic positioning.
              </p>
              <p className="font-mono text-[9px] text-vintage-dark/40 mt-1 uppercase tracking-widest">
                © {new Date().getFullYear()} Chirag Garg • Republic of Exploration
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
