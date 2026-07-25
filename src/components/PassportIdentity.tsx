import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Check, ExternalLink } from 'lucide-react';
import { PASSPORT_CONTACT } from '../data';
import explorerPhoto from './Photo.jpeg';

export default function PassportIdentity() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-vintage-sand border-4 border-vintage-dark rounded-2xl p-6 shadow-xl relative overflow-hidden font-mono text-vintage-dark max-w-full">
      {/* Decorative Passport Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2c2421_1.5px,transparent_1.5px)] [background-size:16px_16px]"></div>
      
      {/* Top Banner */}
      <div className="flex justify-between items-center border-b-2 border-dashed border-vintage-dark/30 pb-4 mb-5">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-vintage-teal animate-spin-slow" />
          <span className="text-[10px] tracking-widest font-bold uppercase text-vintage-teal">REPUBLIC OF EXPLORATION</span>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-vintage-coral font-serif">PASSPORT</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 relative">
        
        {/* Left Side: Avatar and Official Stamps */}
        <div className="md:col-span-4 flex flex-col items-center">
          
          {/* Avatar Container */}
          <div className="relative w-40 h-48 bg-[#fdfbf7] border-2 border-vintage-dark p-1.5 rounded shadow-md rotate-[-1deg] hover:rotate-0 hover:scale-105 hover:shadow-xl hover:z-20 transition-all duration-300 group">
            
            <div className="w-full h-full cursor-default relative overflow-hidden">
              {/* Vintage Filter Overlay */}
              <div className="absolute inset-0 bg-amber-900/5 mix-blend-color-burn pointer-events-none rounded z-10"></div>
              <div className="absolute inset-0 bg-vintage-mustard/5 pointer-events-none rounded z-10"></div>
              
              <div className="w-full h-full bg-[#e8dfc7] flex flex-col items-center justify-between overflow-hidden relative border border-vintage-dark/20 p-2">
                {/* Grid Background in photo */}
                <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#2c2421_1px,transparent_1px),linear-gradient(to_bottom,#2c2421_1px,transparent_1px)] bg-[size:10px_10px]"></div>
                
                {explorerPhoto || PASSPORT_CONTACT.photoUrl ? (
                  <div className="absolute inset-0 w-full h-full z-10">
                    <img 
                      src={explorerPhoto || PASSPORT_CONTACT.photoUrl} 
                      alt="Explorer Portrait" 
                      className="w-full h-full object-cover filter sepia-[0.25] contrast-[1.05] brightness-[0.98]" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  /* Explorer Silhouette Vector (fallback if photoUrl is blank) */
                  <div className="z-10 mt-3 relative">
                    <svg className="w-24 h-24 text-vintage-dark opacity-80" viewBox="0 0 100 100" fill="currentColor">
                      {/* Hat / Fedora */}
                      <path d="M15,40 Q50,30 85,40 Q90,43 80,45 Q50,38 20,45 Q10,43 15,40 Z" fill="currentColor" />
                      <path d="M28,38 L30,22 Q50,15 70,22 L72,38 Z" fill="currentColor" />
                      <rect x="30" y="32" width="40" height="4" fill="#d8694f" />
                      
                      {/* Head & Neck */}
                      <circle cx="50" cy="50" r="14" fill="#2c2421" />
                      <path d="M44,60 L56,60 L52,70 L48,70 Z" fill="#2c2421" />
                      
                      {/* Shoulders / Jacket */}
                      <path d="M22,78 C25,70 38,65 50,65 C62,65 75,70 78,78 C80,82 78,88 78,92 L22,92 C22,88 20,82 22,78 Z" fill="currentColor" />
                      <path d="M44,65 L50,80 L56,65" stroke="#f3edd7" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                )}

                {/* Holographic style stamp seal on the photo */}
                <div className="absolute bottom-2 right-2 w-12 h-12 rounded-full border-2 border-vintage-teal/40 flex items-center justify-center text-[5px] text-vintage-teal/50 uppercase tracking-tight select-none rotate-12 z-20">
                  <div className="text-center">
                    <div>IMMIGRATION</div>
                    <div className="font-bold font-sans">APPROVED</div>
                  </div>
                </div>
                
                <div className="z-10 bg-vintage-dark text-[#f3edd7] text-[8px] font-bold py-0.5 px-3 rounded uppercase tracking-wider mb-1 font-sans">
                  {explorerPhoto || PASSPORT_CONTACT.photoUrl ? 'EXPLORER PHOTO' : 'C. GARG'}
                </div>
              </div>
            </div>
          </div>

          {/* Retro Customs Stamp */}
          <div className="mt-4 relative opacity-85 select-none transform rotate-[8deg] hover:rotate-[-4deg] hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:opacity-100 transition-all duration-300 cursor-pointer">
            <div className="border-2 border-vintage-coral/80 text-vintage-coral/80 rounded-full px-4 py-2 text-center uppercase tracking-widest text-[9px] font-serif max-w-[140px] leading-tight bg-white/5 backdrop-blur-[1px] hover:bg-vintage-coral/10">
              <div className="font-bold border-b border-vintage-coral/40 pb-0.5">VISA DEPARTURE</div>
              <div className="font-sans font-black my-0.5">26.06.2026</div>
              <div className="text-[7px]">PORT: GURUGRAM</div>
            </div>
          </div>

        </div>

        {/* Right Side: Passport Official Details */}
        <div className="md:col-span-8 flex flex-col justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-2 text-xs border-b border-vintage-dark/10 pb-4">
            
            <div className="col-span-2">
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Surname / Nom</span>
              <span className="font-bold font-serif text-base tracking-wide text-vintage-teal">{PASSPORT_CONTACT.surname}</span>
            </div>
            
            <div>
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Passport No.</span>
              <span className="font-bold text-vintage-coral">{PASSPORT_CONTACT.passportNo}</span>
            </div>

            <div className="col-span-2">
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Given Names / Prénoms</span>
              <span className="font-bold font-serif text-base tracking-wide text-vintage-teal">{PASSPORT_CONTACT.givenNames}</span>
            </div>
            
            <div>
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Sex / Sexe</span>
              <span className="font-bold">{PASSPORT_CONTACT.sex}</span>
            </div>

            <div>
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Nationality / Nationalité</span>
              <span className="font-bold">{PASSPORT_CONTACT.nationality}</span>
            </div>

            <div>
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Date of Birth / Date de naiss.</span>
              <span className="font-bold text-vintage-dark/90">{PASSPORT_CONTACT.dateOfBirth}</span>
            </div>

            <div>
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Place of Birth / Lieu de naiss.</span>
              <span className="font-bold">{PASSPORT_CONTACT.placeOfBirth}</span>
            </div>

            <div className="col-span-2">
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Authority / Autorité d'émission</span>
              <span className="font-bold text-vintage-dark/80 text-[11px] font-sans uppercase">{PASSPORT_CONTACT.issuingAuthority}</span>
            </div>

            <div>
              <span className="block text-[9px] text-vintage-dark/50 uppercase tracking-wider">Expiry Date / Date d'expiration</span>
              <span className="font-bold text-vintage-coral font-sans">{PASSPORT_CONTACT.dateOfExpiry}</span>
            </div>
          </div>

          {/* Quick Contact & Custom Ink stamp */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            
            {/* Live Contact links */}
            <div className="sm:col-span-8 space-y-2 text-xs">
              <div 
                className="flex items-center gap-2 hover:bg-vintage-dark/5 p-1 rounded transition-colors cursor-pointer"
                onClick={() => copyToClipboard(PASSPORT_CONTACT.email, 'email')}
                title="Click to copy email"
              >
                <Mail className="w-4 h-4 text-vintage-teal shrink-0" />
                <span className="font-mono text-[11px] break-all">{PASSPORT_CONTACT.email}</span>
                {copied === 'email' ? <Check className="w-3.5 h-3.5 text-green-600" /> : null}
              </div>

              <div 
                className="flex items-center gap-2 hover:bg-vintage-dark/5 p-1 rounded transition-colors cursor-pointer"
                onClick={() => copyToClipboard(PASSPORT_CONTACT.phone, 'phone')}
                title="Click to copy phone"
              >
                <Phone className="w-4 h-4 text-vintage-teal shrink-0" />
                <span className="font-mono text-[11px]">{PASSPORT_CONTACT.phone}</span>
                {copied === 'phone' ? <Check className="w-3.5 h-3.5 text-green-600" /> : null}
              </div>

              <div className="flex items-center gap-2 p-1">
                <MapPin className="w-4 h-4 text-vintage-coral shrink-0" />
                <span className="font-mono text-[11px]">{PASSPORT_CONTACT.location}</span>
              </div>

              <div className="flex items-center gap-2 p-1">
                <Linkedin className="w-4 h-4 text-vintage-teal shrink-0" />
                <a 
                  href={PASSPORT_CONTACT.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-mono text-[11px] text-vintage-teal underline flex items-center gap-1 hover:text-vintage-coral transition-colors"
                >
                  linkedin.com/in/chirag-garg-mdi
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* LinkedIn QR Code Custom Visual Sticker */}
            <div className="sm:col-span-4 flex flex-col items-center justify-center">
              <a 
                href={PASSPORT_CONTACT.linkedinUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center p-2 bg-white border border-vintage-dark/25 rounded shadow-sm hover:shadow-xl hover:scale-110 hover:-translate-y-1.5 hover:z-20 hover:border-vintage-coral transition-all duration-300 cursor-pointer rotate-[-2deg] hover:rotate-0"
                title="Scan or click to visit LinkedIn Profile"
              >
                {/* Simulated QR Code SVG */}
                <svg className="w-16 h-16 text-vintage-dark" viewBox="0 0 100 100" fill="currentColor">
                  {/* Position detection squares */}
                  <rect x="0" y="0" width="30" height="30" />
                  <rect x="5" y="5" width="20" height="20" fill="white" />
                  <rect x="10" y="10" width="10" height="10" />

                  <rect x="70" y="0" width="30" height="30" />
                  <rect x="75" y="5" width="20" height="20" fill="white" />
                  <rect x="80" y="10" width="10" height="10" />

                  <rect x="0" y="70" width="30" height="30" />
                  <rect x="5" y="75" width="20" height="20" fill="white" />
                  <rect x="10" y="80" width="10" height="10" />

                  {/* Random pixels to simulate real QR */}
                  <rect x="35" y="5" width="8" height="8" />
                  <rect x="50" y="0" width="8" height="12" />
                  <rect x="35" y="20" width="12" height="6" />
                  <rect x="55" y="15" width="10" height="10" />
                  <rect x="40" y="35" width="15" height="15" fill="#2d5a5e" /> {/* Accent block */}
                  
                  <rect x="70" y="35" width="8" height="12" />
                  <rect x="85" y="35" width="12" height="6" />
                  <rect x="75" y="50" width="10" height="15" />
                  <rect x="90" y="55" width="8" height="8" />

                  <rect x="35" y="70" width="12" height="12" />
                  <rect x="55" y="75" width="10" height="8" />
                  <rect x="35" y="88" width="20" height="10" />
                  
                  <rect x="70" y="70" width="8" height="8" />
                  <rect x="85" y="70" width="12" height="12" fill="#d96b52" />
                  <rect x="75" y="85" width="20" height="10" />
                </svg>
                
                <span className="text-[7px] tracking-wider font-bold mt-1.5 uppercase text-vintage-teal group-hover:text-vintage-coral flex items-center gap-0.5">
                  SCAN LINKEDIN
                </span>
              </a>
            </div>

          </div>

          {/* Machine Readable Zone (MRZ) - Authentic Passport Detail */}
          <div className="mt-5 pt-3 border-t border-dashed border-vintage-dark/20 text-[10px] font-mono leading-[1.1] text-vintage-dark/60 tracking-wider">
            P&lt;INDGARG&lt;&lt;CHIRAG&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
            <br />
            E9847102A5IND0206260M2606301&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;06
          </div>

        </div>

      </div>

    </div>
  );
}
