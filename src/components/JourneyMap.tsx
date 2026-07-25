import React, { useState } from 'react';
import { MILESTONES } from '../data';
import { Milestone } from '../types';
import { MapPin, Compass, Calendar, Sparkles, Navigation, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function JourneyMap() {
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('mdi'); // Default to MDI Gurgaon

  const activeMilestone = MILESTONES.find((m) => m.id === activeMilestoneId) || MILESTONES[3];

  // SVG coordinates for a beautiful, schematic representation
  const mapPoints: { [key: string]: { x: number; y: number; label: string } } = {
    hapur: { x: 130, y: 110, label: 'Hapur' },
    'iit-bbs': { x: 260, y: 200, label: 'IIT Bhubaneswar' },
    bpcl: { x: 190, y: 160, label: 'BPCL (Transit)' },
    mdi: { x: 120, y: 100, label: 'MDI Gurgaon' },
    destination: { x: 420, y: 70, label: 'Future Frontier' }
  };

  const getThemeColors = (color: string) => {
    switch (color) {
      case 'coral':
        return {
          bg: 'bg-vintage-coral/10 text-vintage-coral',
          border: 'border-vintage-coral',
          text: 'text-vintage-coral',
          accent: '#d8694f',
          badge: 'bg-vintage-coral text-white'
        };
      case 'mustard':
        return {
          bg: 'bg-vintage-mustard/10 text-vintage-mustard',
          border: 'border-vintage-mustard',
          text: 'text-vintage-mustard',
          accent: '#e49f25',
          badge: 'bg-vintage-mustard text-vintage-dark'
        };
      case 'teal':
        return {
          bg: 'bg-vintage-teal/10 text-vintage-teal',
          border: 'border-vintage-teal',
          text: 'text-vintage-teal',
          accent: '#1f6f78',
          badge: 'bg-vintage-teal text-white'
        };
      default:
        return {
          bg: 'bg-vintage-dark/10 text-vintage-dark',
          border: 'border-vintage-dark',
          text: 'text-vintage-dark',
          accent: '#2c2421',
          badge: 'bg-vintage-dark text-vintage-cream'
        };
    }
  };

  const activeColors = getThemeColors(activeMilestone.themeColor);

  return (
    <div className="space-y-6">
      
      {/* Visual Header */}
      <div className="flex items-center justify-between border-b border-vintage-dark/10 pb-2">
        <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-vintage-dark flex items-center gap-2">
          <Compass className="w-5 h-5 text-vintage-coral animate-spin-slow" />
          I. The Expedition Route Map
        </h3>
        <span className="text-[10px] font-mono text-vintage-dark/60 tracking-wider">CLICK PINS TO DECODE JOURNEY</span>
      </div>

      {/* The Map Display Panel */}
      <div className="bg-vintage-sand border-2 border-vintage-dark rounded-xl p-4 shadow-md relative overflow-hidden h-[260px] select-none">
        {/* Map Grid / Compass Overlay */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#2c2421_1px,transparent_1px),linear-gradient(to_bottom,#2c2421_1px,transparent_1px)] bg-[size:30px_30px]"></div>
        
        {/* Schematic Continents/Regions outlines in SVG background */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <svg className="w-full h-full text-vintage-dark/20" viewBox="0 0 500 250" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10,40 C50,20 80,50 100,30 C120,10 140,40 180,20 C220,0 260,30 280,10 C300,-10 320,20 360,10 C400,0 450,40 480,20" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M30,180 C80,220 120,160 170,180 C220,200 250,150 290,190 C330,230 400,180 440,210" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
            
            {/* Vintage Compass Rose */}
            <g transform="translate(420, 180) scale(0.6)">
              <circle cx="0" cy="0" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="-45" x2="0" y2="45" stroke="currentColor" strokeWidth="1.5" />
              <line x1="-45" y1="0" x2="45" y2="0" stroke="currentColor" strokeWidth="1.5" />
              <polygon points="0,-40 5,-10 0,0 -5,-10" fill="currentColor" opacity="0.6" />
              <polygon points="0,40 5,10 0,0 -5,10" fill="currentColor" opacity="0.3" />
              <polygon points="40,0 10,5 0,0 10,-5" fill="currentColor" opacity="0.6" />
              <polygon points="-40,0 -10,5 0,0 -10,-5" fill="currentColor" opacity="0.3" />
              <text x="-4" y="-48" className="text-[12px] font-sans font-bold fill-current" opacity="0.8">N</text>
            </g>
          </svg>
        </div>

        {/* The Flight Paths (Winding Route Connections) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 250" fill="none">
          {/* Main Flight Path Line */}
          <path
            d="M 130,110 C 180,170 210,210 260,200 C 235,185 210,175 190,160 C 160,135 140,115 120,100 C 220,50 320,60 420,70"
            stroke="#2c2421"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="vintage-map-line"
            opacity="0.35"
          />
          {/* Animated active path spotlight */}
          <path
            d="M 130,110 C 180,170 210,210 260,200 C 235,185 210,175 190,160 C 160,135 140,115 120,100 C 220,50 320,60 420,70"
            stroke="#1f6f78"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="12, 120"
            className="vintage-map-line"
            style={{ animationDuration: '4s' }}
          />
        </svg>

        {/* Map Pins / Interactive Dots */}
        {MILESTONES.map((m, i) => {
          const pt = mapPoints[m.id];
          if (!pt) return null;
          const isActive = m.id === activeMilestoneId;
          const colors = getThemeColors(m.themeColor);

          return (
            <button
              key={m.id}
              onClick={() => setActiveMilestoneId(m.id)}
              className="absolute group focus:outline-none transition-transform active:scale-95 cursor-pointer z-10"
              style={{ left: `${pt.x}px`, top: `${pt.y}px`, transform: 'translate(-50%, -50%)' }}
            >
              {/* Dynamic pulse or highlight circle */}
              {isActive && (
                <span className="absolute -inset-4 rounded-full bg-vintage-teal/20 animate-ping pointer-events-none duration-1000"></span>
              )}
              
              {/* Pin Icon */}
              <div className={`p-1.5 rounded-full border-2 bg-vintage-sand shadow-sm transition-all duration-300 ${
                isActive 
                  ? 'border-vintage-dark text-vintage-coral scale-125 z-20 shadow-md' 
                  : 'border-vintage-dark/40 text-vintage-dark/60 hover:text-vintage-teal hover:border-vintage-teal hover:scale-110'
              }`}>
                <MapPin className="w-4 h-4 fill-current" />
              </div>

              {/* Little Floating Label */}
              <div className={`absolute left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded border text-[8px] font-sans font-bold whitespace-nowrap transition-all duration-300 ${
                isActive 
                  ? 'bg-vintage-dark text-vintage-cream border-vintage-dark opacity-100 translate-y-0 shadow-sm' 
                  : 'bg-vintage-sand/90 text-vintage-dark/70 border-vintage-dark/15 opacity-0 group-hover:opacity-100 group-hover:translate-y-[-2px]'
              }`}>
                {pt.label}
              </div>

              {/* Stamp Indicator with sequence index */}
              <span className="absolute -top-3 -right-3 w-4 h-4 bg-vintage-dark text-vintage-cream rounded-full text-[8px] flex items-center justify-center font-serif border border-vintage-sand">
                {i + 1}
              </span>
            </button>
          );
        })}

        {/* Small Schematic Legend */}
        <div className="absolute bottom-3 left-3 bg-vintage-sand/90 border border-vintage-dark/20 px-2 py-1.5 rounded text-[8px] font-mono text-vintage-dark/70 max-w-[120px] space-y-1">
          <div className="font-bold border-b border-vintage-dark/10 pb-0.5 mb-1 uppercase tracking-wider">LOG LEGEND</div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-vintage-coral"></span>
            <span>Origin</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-vintage-teal"></span>
            <span>Academic Stop</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-vintage-mustard"></span>
            <span>Corporate Stop</span>
          </div>
        </div>

        {/* Current Destination Compass Pointer */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-vintage-dark/95 text-vintage-cream px-3 py-1.5 rounded-full border border-vintage-sand/30 shadow text-[9px] font-sans font-medium tracking-wide animate-pulse">
          <Navigation className="w-3 h-3 text-vintage-mustard rotate-45" />
          <span>DESTINATION: BRANDING</span>
        </div>
      </div>

      {/* The Explorer's Travel Logbook Entry (Detailed view of selected milestone) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMilestone.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="bg-vintage-paper border-2 border-vintage-dark rounded-xl p-6 shadow-md relative overflow-hidden min-h-[220px]"
        >
          {/* Wavy paper binder edge on left */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 flex flex-col justify-around items-center opacity-40 bg-[radial-gradient(ellipse_at_center,#2c2421_2px,transparent_3px)] bg-[size:10px_15px]"></div>
          
          <div className="pl-4">
            {/* Meta header of entry */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-vintage-dark/15 pb-2 mb-4 gap-2">
              <div>
                <span className={`text-[9px] font-sans font-bold tracking-widest px-2 py-0.5 rounded uppercase ${activeColors.badge}`}>
                  LOG ENTRY #{MILESTONES.indexOf(activeMilestone) + 1}
                </span>
                <h4 className="font-serif text-xl font-black text-vintage-dark mt-1">
                  {activeMilestone.title}
                </h4>
              </div>
              
              <div className="text-right flex flex-col items-start sm:items-end font-mono text-[10px] text-vintage-dark/60 gap-0.5">
                <span className="flex items-center gap-1">
                  <Globe className="w-3 h-3 text-vintage-teal" />
                  {activeMilestone.coordinates}
                </span>
                <span className="flex items-center gap-1 font-bold text-vintage-coral">
                  <Calendar className="w-3 h-3 text-vintage-coral" strokeWidth={2.5} />
                  {activeMilestone.period}
                </span>
              </div>
            </div>

            {/* Content & Ink Stamp */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              
              <div className="md:col-span-8 space-y-4">
                <p className="font-serif italic text-vintage-dark/90 text-sm leading-relaxed text-justify first-letter:text-3xl first-letter:font-black first-letter:text-vintage-teal first-letter:mr-2 first-letter:float-left">
                  "{activeMilestone.description}"
                </p>

                <div className="space-y-2">
                  <span className="block text-[10px] font-sans font-bold text-vintage-dark/50 tracking-wider uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-vintage-mustard fill-current" />
                    Key Discoveries & Achievements
                  </span>
                  <ul className="space-y-1.5 text-xs text-vintage-dark/95 pl-1.5">
                    {activeMilestone.accomplishments.map((acc, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-vintage-teal select-none mt-0.5">✦</span>
                        <span>{acc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Giant customs ink stamp visual */}
              <div className="md:col-span-4 flex items-center justify-center p-2 relative h-full">
                <div className={`transform rotate-[-8deg] border-4 ${activeColors.border} ${activeColors.text} rounded-lg p-3 text-center uppercase select-none font-serif font-black tracking-widest text-xs opacity-75 border-double bg-vintage-paper/20 shadow-sm max-w-[150px] leading-tight`}>
                  <div className="text-[7px] font-sans tracking-wide">VISA PERMIT</div>
                  <div className="my-1.5 py-0.5 border-y border-current text-[11px] whitespace-nowrap overflow-hidden">
                    {activeMilestone.stampText}
                  </div>
                  <div className="text-[8px] font-mono tracking-widest">{activeMilestone.period}</div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </AnimatePresence>

    </div>
  );
}
