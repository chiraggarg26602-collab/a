import React, { useState } from 'react';
import { PLACES_I_LOVE } from '../data';
import { PlaceIExplore } from '../types';
import { Award, BookOpen, Compass, Milestone, Users, Heart, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function InterestsStamps() {
  const [activeStampName, setActiveStampName] = useState<string>('Travelling');

  const activeStamp = PLACES_I_LOVE.find((s) => s.name === activeStampName) || PLACES_I_LOVE[2];

  const getIcon = (name: string, className: string) => {
    switch (name) {
      case 'Activity':
        return <Award className={className} />; // Represents Badminton beautifully
      case 'BookOpen':
        return <BookOpen className={className} />;
      case 'Compass':
        return <Compass className={className} />;
      case 'Milestone':
        return <Milestone className={className} />;
      case 'Users':
        return <Users className={className} />;
      default:
        return <Heart className={className} />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-vintage-dark/10 pb-2">
        <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-vintage-dark flex items-center gap-2">
          <Camera className="w-5 h-5 text-vintage-coral animate-pulse" />
          IV. Places I Love Exploring (Stamp Album)
        </h3>
        <span className="text-[10px] font-mono text-vintage-dark/60 tracking-wider">CHIRAG'S PERSONAL STAMP RECORD</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Stamp Album Grid */}
        <div className="lg:col-span-8 bg-vintage-sand border-2 border-vintage-dark rounded-xl p-5 shadow-md relative min-h-[160px]">
          {/* Grid lines background representing a stamp album page */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#2c2421_1px,transparent_1px),linear-gradient(to_bottom,#2c2421_1px,transparent_1px)] bg-[size:16px_16px]"></div>
          
          <div className="flex flex-wrap gap-5 justify-center relative z-10 py-2">
            {PLACES_I_LOVE.map((stamp) => {
              const isActive = stamp.name === activeStampName;
              return (
                <button
                  key={stamp.name}
                  onClick={() => setActiveStampName(stamp.name)}
                  className={`relative flex flex-col items-center justify-center p-3 bg-white border-2 border-vintage-dark text-vintage-dark shadow-sm hover:shadow-xl transition-all duration-300 transform select-none cursor-pointer active:scale-95 ${
                    isActive 
                      ? 'scale-115 rotate-0 border-vintage-coral ring-4 ring-vintage-coral/30 shadow-xl z-20 -translate-y-2' 
                      : `${stamp.stampStyle} hover:scale-110 hover:-translate-y-2 hover:rotate-0 hover:z-10 hover:shadow-lg`
                  }`}
                  style={{
                    // Simulating a real stamp's scalloped edge with a stylized dashed border inside
                    width: '105px',
                    height: '115px'
                  }}
                >
                  {/* Stamp perforated edge simulation */}
                  <div className="absolute -inset-[3px] border-4 border-dashed border-[#f3edd7] pointer-events-none"></div>

                  <div className="border border-dashed border-vintage-dark/40 w-full h-full flex flex-col items-center justify-between p-1">
                    {/* Tiny nominal value (typical on stamps) */}
                    <div className="w-full flex justify-between text-[6px] font-mono tracking-tighter opacity-50 font-bold leading-none">
                      <span>IND</span>
                      <span>₹ 20.00</span>
                    </div>

                    <div className="p-1 rounded bg-vintage-sand/30 my-0.5">
                      {getIcon(stamp.iconName, `w-7 h-7 text-vintage-teal ${isActive ? 'text-vintage-coral' : ''}`)}
                    </div>

                    <span className="text-[8px] font-serif font-black uppercase text-center leading-tight truncate w-full tracking-tighter">
                      {stamp.name}
                    </span>

                    {/* Stamp cancel circle overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                      <div className="w-10 h-10 rounded-full border border-current flex items-center justify-center text-[3px] uppercase font-mono font-bold rotate-12">
                        POSTED
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Stamp Narrative Box */}
        <div className="lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStamp.name}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="bg-vintage-paper border-2 border-vintage-dark rounded-xl p-5 shadow-md relative min-h-[160px] flex flex-col justify-center"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 border-b border-vintage-dark/15 pb-1.5">
                  <span className="text-[10px] font-sans font-bold text-vintage-coral tracking-widest uppercase">
                    JOURNAL NOTE:
                  </span>
                  <h4 className="font-serif text-sm font-black text-vintage-dark">
                    {activeStamp.name}
                  </h4>
                </div>

                <p className="font-sans text-xs italic text-vintage-dark/85 leading-relaxed">
                  "{activeStamp.description}"
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
