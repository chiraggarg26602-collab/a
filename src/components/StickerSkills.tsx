import React, { useState } from 'react';
import { TRAVEL_ESSENTIALS } from '../data';
import { Luggage, HelpCircle, Compass, Sparkles, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function StickerSkills() {
  const [activeSkillName, setActiveSkillName] = useState<string>('Storytelling');

  const activeSkill = TRAVEL_ESSENTIALS.find((s) => s.name === activeSkillName) || TRAVEL_ESSENTIALS[0];

  // Helper to determine sticker style classes based on shapes
  const getStickerShapeClasses = (shape: string, isActive: boolean) => {
    const activeRing = isActive 
      ? 'ring-4 ring-offset-2 ring-vintage-teal scale-105 shadow-md -translate-y-1' 
      : 'hover:scale-110 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300';
    switch (shape) {
      case 'circle':
        return `rounded-full aspect-square flex flex-col items-center justify-center text-center p-3 border-2 border-dashed ${activeRing}`;
      case 'badge':
        return `rounded-lg flex flex-col items-center justify-center text-center p-3 border-4 border-double ${activeRing}`;
      case 'tag':
        return `rounded-tr-2xl rounded-l flex flex-col items-center justify-center text-center p-3 border-2 border-solid relative overflow-hidden ${activeRing}`;
      case 'oval':
        return `rounded-[50%] aspect-video flex flex-col items-center justify-center text-center p-3 border-2 border-solid ${activeRing}`;
      default:
        return `rounded p-3 border-2 ${activeRing}`;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-vintage-dark/10 pb-2">
        <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-vintage-dark flex items-center gap-2">
          <Luggage className="w-5 h-5 text-vintage-coral animate-bounce" />
          III. Travel Essentials & Suitcase Stickers
        </h3>
        <span className="text-[10px] font-mono text-vintage-dark/60 tracking-wider">TAP STICKERS TO EXAMINE SKILLS</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Sticker Grid (The Suitcase Lid) */}
        <div className="md:col-span-7 bg-amber-950/5 border-2 border-vintage-dark rounded-xl p-5 shadow-inner relative min-h-[220px]">
          
          {/* Subtle leather texture overlay to feel like a suitcase lid */}
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,transparent_30%,rgba(44,36,33,0.06)_100%) rounded-lg pointer-events-none"></div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 relative z-10">
            {TRAVEL_ESSENTIALS.map((skill, i) => {
              const isActive = skill.name === activeSkillName;
              const rotation = [
                'rotate-[-3deg]',
                'rotate-[4deg]',
                'rotate-[-5deg]',
                'rotate-[2deg]',
                'rotate-[6deg]',
                'rotate-[-4deg]',
              ][i % 6];

              return (
                <button
                  key={skill.name}
                  onClick={() => setActiveSkillName(skill.name)}
                  className={`w-full font-serif text-sm font-black transition-all duration-300 transform shadow-sm cursor-pointer select-none active:scale-95 ${rotation} ${skill.tagColor} ${getStickerShapeClasses(skill.stickerShape, isActive)}`}
                >
                  {/* Suitcase Tag String decoration */}
                  {skill.stickerShape === 'tag' && (
                    <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-vintage-sand/90 border border-vintage-dark/30 flex items-center justify-center">
                      <div className="w-1 h-1 bg-vintage-dark rounded-full"></div>
                    </div>
                  )}

                  <span className="text-xs uppercase tracking-wider leading-tight drop-shadow-sm">{skill.name}</span>
                  
                  {/* Mini stamp detail inside sticker */}
                  <span className="block text-[6px] font-mono tracking-widest uppercase opacity-40 mt-1">
                    CERTIFIED • OK
                  </span>
                </button>
              );
            })}
          </div>

          {/* suitcase metal corners visual decoration */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-vintage-dark/50"></div>
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-vintage-dark/50"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-vintage-dark/50"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-vintage-dark/50"></div>
        </div>

        {/* Right Side: Log of Skill Examination */}
        <div className="md:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="bg-vintage-paper border-2 border-vintage-dark rounded-xl p-5 shadow-md relative min-h-[220px] flex flex-col justify-between"
            >
              {/* Sticker cancellation ink mark across the box */}
              <div className="absolute top-2 right-2 opacity-15 pointer-events-none select-none">
                <svg className="w-20 h-20 text-vintage-coral" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M10,50 C20,20 80,20 90,50 L80,50 C70,30 30,30 20,50 Z" />
                  <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="2" fill="none" />
                  <text x="18" y="54" className="text-[6px] tracking-widest font-bold fill-current rotate-[-12deg]">ESSENTIAL PASSED</text>
                </svg>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-vintage-dark/15 pb-2">
                  <Sparkles className="w-4 h-4 text-vintage-mustard fill-current" />
                  <span className="font-serif text-sm font-black uppercase text-vintage-dark tracking-wide">
                    {activeSkill.name}
                  </span>
                </div>

                <p className="font-sans text-xs text-vintage-dark/85 leading-relaxed text-justify">
                  {activeSkill.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-dashed border-vintage-dark/15 text-[10px] font-mono text-vintage-dark/65 space-y-1 bg-[#faf6ed] p-2.5 rounded">
                <div className="font-bold text-vintage-teal uppercase flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  STAMP ACQUISITION LOG:
                </div>
                <div>{activeSkill.lessonLearned}</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
