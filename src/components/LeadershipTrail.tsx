import React from 'react';
import { LEADERSHIP_STOPS } from '../data';
import { Award, Palette, TrendingUp, Megaphone, Flag, Milestone, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function LeadershipTrail() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Award':
        return <Award className="w-5 h-5 text-vintage-cream" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-vintage-cream" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-vintage-cream" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5 text-vintage-cream" />;
      default:
        return <Flag className="w-5 h-5 text-vintage-cream" />;
    }
  };

  const getSignColorClass = (index: number) => {
    const schemas = [
      { bg: 'bg-vintage-teal text-vintage-cream', border: 'border-vintage-teal', pin: 'bg-vintage-coral' },
      { bg: 'bg-vintage-coral text-vintage-cream', border: 'border-vintage-coral', pin: 'bg-vintage-mustard' },
      { bg: 'bg-vintage-dark text-vintage-cream', border: 'border-vintage-dark', pin: 'bg-vintage-teal' },
      { bg: 'bg-vintage-mustard text-vintage-dark', border: 'border-vintage-mustard', pin: 'bg-vintage-coral' },
    ];
    return schemas[index % schemas.length];
  };

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-vintage-dark/10 pb-2">
        <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-vintage-dark flex items-center gap-2">
          <Milestone className="w-5 h-5 text-vintage-coral animate-pulse" />
          II. Leadership Stops & Signboards
        </h3>
        <span className="text-[10px] font-mono text-vintage-dark/60 tracking-wider">CREATIVE PATHWAY OF IMPACT</span>
      </div>

      {/* Hiking Trail layout of Signboards */}
      <div className="relative pl-6 sm:pl-10 space-y-10 py-4">
        
        {/* Winding road/trail line SVG in background */}
        <div className="absolute left-6 sm:left-10 top-0 bottom-0 w-1 flex items-center justify-center">
          {/* Vertical dashed trail line */}
          <div className="w-0.5 h-full border-l-2 border-dashed border-vintage-dark/25"></div>
        </div>

        {LEADERSHIP_STOPS.map((stop, i) => {
          const schema = getSignColorClass(i);
          const isEven = i % 2 === 0;

          return (
            <div key={stop.id} className="relative group">
              {/* Pine Trail Map Pin Dot */}
              <div className={`absolute -left-6 sm:-left-10 top-5 w-4 h-4 rounded-full border-2 border-vintage-dark ${schema.pin} z-10 shadow-sm flex items-center justify-center`}>
                <div className="w-1.5 h-1.5 bg-vintage-sand rounded-full"></div>
              </div>

              {/* Wooden Signboard Box */}
              <motion.div
                whileHover={{ rotate: isEven ? 0.5 : -0.5, y: -2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="bg-vintage-sand border-2 border-vintage-dark rounded-xl p-5 pl-7 shadow-md relative overflow-hidden flex flex-col md:flex-row gap-4 ml-4"
              >
                {/* Decorative Wood Plank Grain Overlay */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#2c2421_1px,transparent_1px)] bg-[size:12px]"></div>

                {/* Left post connection strip */}
                <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-vintage-dark/95"></div>

                {/* Left Side: Illustrated Signpost Header */}
                <div className="md:w-1/3 flex md:flex-col items-center justify-start gap-3 border-b md:border-b-0 md:border-r border-vintage-dark/10 pb-3 md:pb-0 md:pr-4">
                  {/* Wooden sign shape hanger */}
                  <div className={`w-12 h-12 rounded-lg ${schema.bg} flex items-center justify-center border-2 border-vintage-dark shadow-sm shrink-0 rotate-[-4deg] group-hover:rotate-0 transition-transform duration-300`}>
                    {getIcon(stop.iconName)}
                  </div>
                  <div className="text-left md:text-center">
                    <span className="block text-[9px] font-mono font-bold tracking-wider text-vintage-dark/50 uppercase">{stop.organization}</span>
                    <span className="block text-[10px] font-sans font-bold text-vintage-coral mt-0.5 uppercase">{stop.period}</span>
                  </div>
                </div>

                {/* Right Side: Achievements Details */}
                <div className="md:w-2/3 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="font-serif text-base font-black text-vintage-dark group-hover:text-vintage-teal transition-colors leading-tight">
                      {stop.role}
                    </h4>
                    <p className="font-sans text-xs text-vintage-dark/80 mt-1 leading-relaxed text-justify">
                      {stop.description}
                    </p>
                  </div>

                  {/* Stamp highlighting high impact indicator */}
                  <div className="bg-[#f0ece1] border-l-4 border-vintage-teal/70 px-3 py-1.5 rounded-r text-[11px] italic text-vintage-dark/90 flex items-start gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-vintage-teal shrink-0 mt-0.5" />
                    <span><strong>Discovery:</strong> {stop.highlight}</span>
                  </div>
                </div>

              </motion.div>
            </div>
          );
        })}

        {/* Trail end flag indicator */}
        <div className="relative pl-4 flex items-center gap-3 text-vintage-dark/50 select-none">
          <div className="w-4 h-4 rounded-full bg-vintage-dark/10 flex items-center justify-center border border-vintage-dark/30 ml-[-4px]">
            <span className="w-1.5 h-1.5 rounded-full bg-vintage-dark/40"></span>
          </div>
          <span className="font-serif italic text-xs tracking-wider">End of current leadership route • Adventure continues...</span>
        </div>

      </div>

    </div>
  );
}
