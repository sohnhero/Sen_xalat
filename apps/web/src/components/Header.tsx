"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if we should use dark mode styling (e.g., on Home hero)
  const isDarkBase = pathname === '/';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[500] h-24 flex items-center justify-between px-6 md:px-16 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-3xl border-b border-slate-200/60 shadow-lg shadow-black/5' 
          : isDarkBase ? 'bg-transparent' : 'bg-white/60 backdrop-blur-xl border-b border-slate-100'
      }`}>
         <Link href="/" className="flex items-center gap-2 md:gap-3 group">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 ${
              isScrolled || !isDarkBase ? 'bg-slate-900 shadow-xl' : 'bg-white shadow-2xl'
            }`}>
               <span className={`${isScrolled || !isDarkBase ? 'text-white' : 'text-black'} font-display font-black text-xl md:text-2xl`}>S</span>
            </div>
            <span className={`text-2xl md:text-3xl font-display font-black tracking-tighter transition-colors duration-500 ${
              isScrolled || !isDarkBase ? 'text-slate-950' : 'text-white'
            }`}>
              Sen<span className="opacity-30">Xalat</span>
            </span>
         </Link>
         
         {/* Desktop Navigation */}
         <div className="hidden lg:flex items-center gap-12">
            {[
              { name: 'Explorer', href: '/explorer' },
               { name: 'Établissements', href: '/restaurants' },
              { name: 'Mon Profil', href: '/profile' }
            ].map((item) => (
               <Link 
                 key={item.name} 
                 href={item.href} 
                 className={`text-xs font-display font-black uppercase tracking-[0.2em] transition-all duration-300 relative group py-4 px-2 -mx-2 hover:opacity-100 ${
                   isScrolled || !isDarkBase ? 'text-slate-950/60 hover:text-slate-950' : 'text-white/60 hover:text-white'
                 }`}
               >
                 {item.name}
                 <span className={`absolute bottom-2 left-0 h-[2px] transition-all duration-500 group-hover:w-full bg-teranga-500 ${
                   pathname === item.href ? 'w-full' : 'w-0'
                 }`}></span>
               </Link>
            ))}
         </div>

         <div className="flex items-center gap-4 md:gap-6">
            <Link 
              href="/add-review" 
              className={`hidden md:flex items-center gap-2 text-xs font-display font-black uppercase tracking-[0.2em] transition-all px-6 py-3 rounded-full border ${
                isScrolled || !isDarkBase 
                  ? 'border-slate-200 text-slate-950 hover:bg-slate-900 hover:text-white' 
                  : 'border-white/20 text-white hover:bg-white hover:text-black'
              }`}
            >
               <span className="text-teranga-500">★</span> Écrire un avis
            </Link>
            <Link 
              href="/login"
              className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95 group/auth shadow-xl ${
                isScrolled || !isDarkBase 
                  ? 'bg-slate-900 text-white hover:bg-teranga-500' 
                  : 'bg-white text-slate-950 hover:bg-teranga-500 hover:text-white'
              }`}
            >
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-500 group-hover/auth:rotate-12">
                  <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 21V19C6 16.7909 7.79086 15 10 15H14C16.2091 15 18 16.7909 18 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </Link>

            {/* Hamburger Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 transition-all ${
                isScrolled || !isDarkBase ? 'text-slate-900' : 'text-white'
              }`}
            >
              <div className={`w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
              <div className={`w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
            </button>
         </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[490] lg:hidden transition-all duration-700 ease-emphasized ${
        isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        <div className="absolute inset-0 bg-white/95 backdrop-blur-3xl"></div>
        <div className="relative h-full flex flex-col p-12 pt-40">
           <div className="flex flex-col gap-10">
              {[
                { name: 'Explorer', href: '/explorer' },
                { name: 'Établissements', href: '/restaurants' },
                { name: 'Mon Profil', href: '/profile' },
                { name: 'Écrire un avis', href: '/add-review' }
              ].map((item, i) => (
                <Link 
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-4xl font-display font-black tracking-tighter uppercase text-slate-900 hover:text-teranga-500 transition-all ${
                    isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {item.name}
                </Link>
              ))}
           </div>

           <div className={`mt-auto pt-12 border-t border-slate-100 flex items-center justify-between transition-all duration-700 delay-300 ${
             isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
           }`}>
              <div className="text-[9px] font-black uppercase tracking-widest text-slate-300">
                SenXalat Studio • Edition 2026
              </div>
           </div>
        </div>
      </div>
    </>
  );
}
