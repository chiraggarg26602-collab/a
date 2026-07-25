import React, { useState } from 'react';
import { Ticket, Plane, Calendar, User, Printer, ShieldAlert, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BoardingPassGenerator() {
  const [companyName, setCompanyName] = useState<string>('');
  const [targetRole, setTargetRole] = useState<string>('Brand Marketing Manager');
  const [isPrinted, setIsPrinted] = useState<boolean>(false);
  const [printing, setPrinting] = useState<boolean>(false);

  const roles = [
    'Brand Marketing Manager',
    'Product Marketing Manager',
    'Marketing Consultant',
    'Global Brand Manager',
    'Growth & Product Lead',
    'Marketing Strategist'
  ];

  const handlePrint = (e: React.FormEvent) => {
    e.preventDefault();
    setPrinting(true);
    setTimeout(() => {
      setPrinting(false);
      setIsPrinted(true);
    }, 1500);
  };

  const getTodayDate = () => {
    return new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).toUpperCase();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-vintage-dark/10 pb-2">
        <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-vintage-dark flex items-center gap-2">
          <Ticket className="w-5 h-5 text-vintage-coral animate-pulse" />
          V. Dynamic Boarding Pass Generator
        </h3>
        <span className="text-[10px] font-mono text-vintage-dark/60 tracking-wider">ISSUE YOUR RECRUITMENT TICKET</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Input Form */}
        <div className="lg:col-span-4 bg-vintage-sand border-2 border-vintage-dark rounded-xl p-5 shadow-md flex flex-col justify-between">
          <form onSubmit={handlePrint} className="space-y-4">
            <span className="block text-[10px] font-mono font-bold text-vintage-dark/60 uppercase tracking-widest border-b border-vintage-dark/10 pb-1.5">
              1. TICKET BOOKING PANEL
            </span>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase text-vintage-dark">
                Arrival Destination (Your Company)
              </label>
              <input
                type="text"
                placeholder="e.g. Google, P&G, Unilever"
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value);
                  setIsPrinted(false);
                }}
                maxLength={25}
                className="w-full text-xs font-sans px-3 py-2 bg-white border-2 border-vintage-dark rounded-lg text-vintage-dark placeholder-vintage-dark/30 focus:outline-none focus:border-vintage-teal"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase text-vintage-dark">
                Target Port of Call (Role)
              </label>
              <select
                value={targetRole}
                onChange={(e) => {
                  setTargetRole(e.target.value);
                  setIsPrinted(false);
                }}
                className="w-full text-xs font-sans px-3 py-2 bg-white border-2 border-vintage-dark rounded-lg text-vintage-dark focus:outline-none focus:border-vintage-teal"
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={printing}
              className={`w-full font-serif font-black text-xs uppercase py-2.5 px-4 rounded-lg border-2 border-vintage-dark flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-all duration-200 ${
                printing 
                  ? 'bg-vintage-sand text-vintage-dark/40 cursor-not-allowed' 
                  : 'bg-vintage-teal text-vintage-cream hover:bg-vintage-coral hover:text-white hover:-translate-y-0.5'
              }`}
            >
              <Printer className="w-4 h-4" />
              {printing ? 'PRINTING BOARDING PASS...' : 'ISSUE BOARDING PASS'}
            </button>
          </form>

          <div className="mt-4 pt-3 border-t border-dashed border-vintage-dark/15 text-[9px] font-mono text-vintage-dark/50 flex items-start gap-1.5 leading-tight">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-vintage-coral" />
            <span>This ticket is valid for direct transport to an immediate marketing interview. Do not lose your stub!</span>
          </div>
        </div>

        {/* Right Side: Tactile Ticket Stub */}
        <div className="lg:col-span-8 flex items-center justify-center relative bg-neutral-100 rounded-xl border border-vintage-dark/15 p-4 overflow-hidden min-h-[220px]">
          {/* Faint blueprint background inside ticket dock */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#2c2421_1.5px,transparent_1.5px)] bg-[size:12px_12px]"></div>

          <AnimatePresence mode="wait">
            {printing ? (
              // Loading/printing animation state
              <motion.div
                key="printing-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center space-y-3 font-serif italic text-sm text-vintage-dark"
              >
                <div className="relative w-12 h-12 flex items-center justify-center rounded-full border-4 border-dashed border-vintage-teal animate-spin">
                  <Plane className="w-5 h-5 text-vintage-teal" />
                </div>
                <span>Engraving ticket details onto magnetic paper...</span>
              </motion.div>
            ) : (
              // Real Boarding Pass ticket visualization
              <motion.div
                key="boarding-pass-state"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-2xl bg-vintage-sand border-2 border-vintage-dark rounded-xl shadow-md relative overflow-hidden flex flex-col sm:flex-row text-vintage-dark font-mono select-none"
              >
                {/* Left Section (Main Ticket) */}
                <div className="flex-1 p-5 space-y-4">
                  {/* Ticket Header */}
                  <div className="flex justify-between items-center border-b border-vintage-dark/15 pb-2">
                    <div className="flex items-center gap-1.5">
                      <Plane className="w-4 h-4 text-vintage-teal" />
                      <span className="text-[10px] font-black uppercase tracking-wider text-vintage-teal">CHIRAG GARG AIRWAYS</span>
                    </div>
                    <span className="text-[9px] font-black border-2 border-vintage-coral text-vintage-coral px-1.5 py-0.5 rounded rotate-[2deg]">
                      CG-2026
                    </span>
                  </div>

                  {/* Flight Route Details */}
                  <div className="grid grid-cols-7 gap-1 items-center justify-between py-2 text-center">
                    <div className="col-span-3 text-left">
                      <span className="block text-[8px] text-vintage-dark/40 uppercase">FROM PORT</span>
                      <span className="block text-sm font-black text-vintage-dark font-serif tracking-wide leading-none">MDI-G</span>
                      <span className="block text-[8px] truncate mt-1">MDI GURGAON</span>
                    </div>
                    <div className="col-span-1 flex flex-col items-center justify-center">
                      <Plane className="w-4 h-4 text-vintage-coral rotate-90" />
                      <span className="text-[6px] text-vintage-dark/40 uppercase mt-0.5">NON-STOP</span>
                    </div>
                    <div className="col-span-3 text-right">
                      <span className="block text-[8px] text-vintage-dark/40 uppercase">TO DESTINATION</span>
                      <span className="block text-sm font-black text-vintage-teal font-serif tracking-wide leading-none truncate max-w-full uppercase">
                        {companyName.trim() ? companyName.slice(0, 10) : 'GLOBAL HR'}
                      </span>
                      <span className="block text-[8px] truncate mt-1 uppercase">
                        {companyName.trim() ? companyName : 'GLOBAL BRAND PARTNER'}
                      </span>
                    </div>
                  </div>

                  {/* Passenger Information */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-vintage-dark/10 pt-3 text-[10px]">
                    <div>
                      <span className="block text-[8px] text-vintage-dark/40 uppercase">PASSENGER NAME</span>
                      <span className="block font-bold text-vintage-dark truncate">GARG / CHIRAG</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-vintage-dark/40 uppercase">DEPARTURE DATE</span>
                      <span className="block font-bold text-vintage-dark">{getTodayDate()}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-vintage-dark/40 uppercase">CLASS</span>
                      <span className="block font-bold text-vintage-coral">EXECUTIVE</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-vintage-dark/40 uppercase">SEAT NO.</span>
                      <span className="block font-bold text-vintage-dark">01-A (WINDOW)</span>
                    </div>
                  </div>
                </div>

                {/* Perforation Line divider */}
                <div className="hidden sm:flex flex-col items-center justify-between w-4 bg-vintage-sand relative border-l-2 border-dashed border-vintage-dark/20 py-1 select-none">
                  <div className="w-3 h-3 bg-neutral-100 rounded-full border border-vintage-dark/15 absolute -top-1.5 -left-1.5"></div>
                  <div className="w-3 h-3 bg-neutral-100 rounded-full border border-vintage-dark/15 absolute -bottom-1.5 -left-1.5"></div>
                </div>

                {/* Right Section (Ticket Stub) */}
                <div className="sm:w-48 bg-vintage-sand/55 p-5 flex flex-col justify-between border-t sm:border-t-0 sm:border-l border-vintage-dark/10 relative">
                  
                  {/* Stub header */}
                  <div className="flex justify-between items-center text-[8px] font-black border-b border-vintage-dark/15 pb-1.5 mb-2 text-vintage-dark/50">
                    <span>BOARDING PASS STUB</span>
                    <span>FLT CG2026</span>
                  </div>

                  <div className="space-y-2 text-[10px]">
                    <div>
                      <span className="block text-[7px] text-vintage-dark/40 uppercase">TARGET DEPARTMENT / ROLE</span>
                      <span className="block font-bold text-vintage-teal truncate max-w-full uppercase text-[9px]">
                        {targetRole}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[7px] text-vintage-dark/40 uppercase">STATUS</span>
                      <span className="block font-bold text-vintage-coral uppercase text-[9px] flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-vintage-mustard fill-current" />
                        READY TO ONBOARD
                      </span>
                    </div>
                  </div>

                  {/* Airport Barcode simulation SVG */}
                  <div className="mt-4 pt-2 border-t border-vintage-dark/10 flex flex-col items-center">
                    <svg className="w-full h-8 text-vintage-dark" viewBox="0 0 100 20" fill="currentColor">
                      <rect x="0" width="3" height="20" />
                      <rect x="5" width="1" height="20" />
                      <rect x="7" width="2" height="20" />
                      <rect x="11" width="4" height="20" />
                      <rect x="17" width="1" height="20" />
                      <rect x="20" width="2" height="20" />
                      <rect x="24" width="3" height="20" />
                      <rect x="29" width="1" height="20" />
                      <rect x="32" width="2" height="20" />
                      <rect x="36" width="4" height="20" />
                      <rect x="42" width="1" height="20" />
                      <rect x="45" width="3" height="20" />
                      <rect x="50" width="2" height="20" />
                      <rect x="54" width="1" height="20" />
                      <rect x="57" width="4" height="20" />
                      <rect x="63" width="2" height="20" />
                      <rect x="67" width="3" height="20" />
                      <rect x="72" width="1" height="20" />
                      <rect x="75" width="4" height="20" />
                      <rect x="81" width="1" height="20" />
                      <rect x="84" width="2" height="20" />
                      <rect x="88" width="3" height="20" />
                      <rect x="93" width="1" height="20" />
                      <rect x="96" width="4" height="20" />
                    </svg>
                    <span className="text-[6px] text-vintage-dark/50 mt-1 uppercase tracking-widest font-mono">
                      *MDI-G TO {companyName.trim() ? companyName.toUpperCase() : 'PORT'}*
                    </span>
                  </div>

                  {/* Printed Overlay ink stamp */}
                  {isPrinted && (
                    <div className="absolute inset-0 bg-transparent flex items-center justify-center p-3 pointer-events-none">
                      <div className="transform rotate-[-12deg] border-4 border-vintage-coral text-vintage-coral rounded-xl px-4 py-2 text-center uppercase tracking-widest text-[12px] font-black bg-vintage-sand/90 opacity-90 border-double">
                        ISSUED OK
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
