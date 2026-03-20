"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';

export default function Home() {
   const [showConcept, setShowConcept] = useState(false);
   return (
      <main className="min-h-screen bg-white dark:bg-slate-950 selection:bg-teranga-500 selection:text-white">
         <Header />
         {/* Dynamic Background Noise */}

         {/* Hero Section: Cinematic Overhaul */}
         <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
            <div className="absolute inset-0 z-0 pointer-events-none">
               <Image
                  src="/assets/dakar_hero_v2.png"
                  alt="Dakar Maritime Premium"
                  fill
                  className="object-cover opacity-80 scale-105 animate-float"
                  priority
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
               <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>
            </div>

            <div className="relative z-[150] text-center px-6">
               <div className="overflow-hidden mb-4">
                  {/* <span className="block text-teranga-500 font-display font-black text-xs md:text-sm uppercase tracking-[0.5em] animate-slide-up">
                  Sénégal • Edition 2026
               </span> */}
               </div>

               <h1 className="text-5xl sm:text-7xl md:heading-monumental text-white mb-8 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] font-display font-black leading-[0.9] tracking-tighter">
                  <span className="block animate-slide-up" style={{ animationDelay: '0.1s' }}>AUTHENTIQUES</span>
                  <span className="block text-outline-white italic opacity-80 animate-slide-up" style={{ animationDelay: '0.2s' }}>AVIS.</span>
                  <span className="block text-teranga-500 animate-slide-up drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)]" style={{ animationDelay: '0.3s' }}>VÉRIFIÉS.</span>
               </h1>

               <div className="max-w-xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                  <p className="text-white/80 text-lg md:text-xl font-light leading-relaxed drop-shadow-md">
                     Plus qu'un avis, une immersion. Découvrez les hôtels, restaurants, services et secrets les mieux gardés du Sénégal à travers l'œil de ceux qui y vivent.
                  </p>
               </div>

               <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-12 animate-fade-in" style={{ animationDelay: '0.7s' }}>
                  <Link href="/restaurants" className="btn-premium px-12 py-5 w-full sm:w-auto min-w-0 sm:min-w-[240px] text-center">
                     Explorer la Ville
                  </Link>
                  <button
                     onClick={() => setShowConcept(true)}
                     className="flex items-center gap-6 group cursor-pointer p-4 -m-4 transition-all"
                  >
                     <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-500 shadow-2xl group-hover:scale-110">
                        <span className="ml-1 text-xl">▶</span>
                     </div>
                     <div className="flex flex-col items-start">
                        <span className="text-xs font-display font-black uppercase tracking-[0.3em] text-white/60 group-hover:text-white transition-colors">Le Concept</span>
                        <span className="text-[9px] font-black uppercase tracking-widest text-teranga-500 opacity-60 group-hover:opacity-100 transition-opacity">Regarder la vidéo</span>
                     </div>
                  </button>
               </div>
            </div>

            {/* Hero Bottom Bar */}
            <div className="absolute bottom-12 left-0 right-0 z-10 px-6 md:px-16 flex items-end justify-between text-white/40">
               <div className="text-[9px] md:text-[10px] font-display font-black uppercase tracking-[0.3em]">
                  SCROLL TO DISCOVER <br />
                  <span className="text-white hidden md:inline">Dakar Plateau • Almadies • Ngor</span>
                  <span className="text-white md:hidden">Sénégal • Edition 28</span>
               </div>
               <div className="flex gap-4">
                  <div className="w-[1px] h-12 md:h-16 bg-white/10 relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-full bg-teranga-500 -translate-y-full animate-progress"></div>
                  </div>
               </div>
            </div>
         </section>

         {/* Philosophy Section */}
         <section className="relative py-32 px-8 md:px-16 bg-white overflow-hidden">
            <div className="absolute top-0 right-0 opacity-5 translate-x-1/4 -translate-y-1/4 pointer-events-none select-none">
               <h2 className="text-[20rem] font-display font-black text-slate-200 leading-none">TERANGA</h2>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
               <div className="relative aspect-square md:aspect-[3/4] group overflow-hidden bg-slate-100 rounded-[40px] md:rounded-[60px]">
                  <Image
                     src="https://images.unsplash.com/photo-1549294413-26f195200c16?q=80&w=1964&auto=format&fit=crop"
                     alt="Architecture Sénégalaise"
                     fill
                     className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-atlantic-500/10 mix-blend-overlay"></div>
               </div>

               <div className="space-y-8 md:space-y-12">
                  <div className="w-16 md:w-20 h-1 bg-teranga-500"></div>
                  <h2 className="text-4xl md:text-7xl font-display font-black text-slate-900 leading-[0.9] tracking-tighter">
                     L'EXCELLENCE <br /> SANS LIMITE.
                  </h2>
                  <p className="text-xl text-slate-600 leading-relaxed font-light">
                     Hôtels de luxe, tables d'exception ou services sur-mesure... SenXalat est votre boussole pour l'authenticité au Sénégal. Nos avis vérifiés garantissent une expérience sans compromis.
                  </p>
                  <div className="grid grid-cols-2 gap-12 pt-8">
                     <div className="group cursor-pointer">
                        <h4 className="text-3xl font-display font-black text-slate-900 group-hover:text-teranga-500 transition-colors">01.</h4>
                        <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mt-2">Dormir • Hôtels</p>
                     </div>
                     <div className="group cursor-pointer">
                        <h4 className="text-3xl font-display font-black text-slate-900 group-hover:text-teranga-500 transition-colors">02.</h4>
                        <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mt-2">Savourer • Tables</p>
                     </div>
                  </div>
                  <Link href="/explorer" className="btn-premium inline-block w-auto !px-12 !py-4 text-[10px] tracking-[0.3em] mt-12">
                     DÉCOUVRIR LE SÉNÉGAL
                  </Link>
               </div>
            </div>
         </section>

         {/* Featured Section: The Grid */}
         <section className="py-24 md:py-32 px-6 md:px-8 bg-slate-950 overflow-hidden">
            <div className="max-w-7xl mx-auto">
               <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 md:mb-24 gap-8">
                  <h2 className="text-5xl md:text-8xl font-display font-black text-white leading-[0.8]">
                     LA SÉLECTION <br />
                     <span className="text-teranga-500">DAKAROISE.</span>
                  </h2>
                  <p className="text-white/40 max-w-sm text-left md:text-right text-[10px] md:text-xs uppercase font-black tracking-widest leading-loose">
                     SEULEMENT LE MEILLEUR. <br /> AUCUN REMPLISSAGE. <br /> JUSTE L'AUTHENTIQUE.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                  {/* Large Card */}
                  <div className="md:col-span-8 group cursor-pointer relative aspect-square md:aspect-auto md:h-[600px] overflow-hidden rounded-[32px] md:rounded-[40px]">
                     <Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" alt="Hôtel d'exception" fill className="object-cover transition-transform duration-[3s] group-hover:scale-110" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                     <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12 md:right-12 flex items-end justify-between">
                        <div>
                           <span className="text-teranga-500 text-[9px] md:text-[10px] uppercase font-black tracking-[0.5em] mb-2 md:mb-4 block">Escale de l'année</span>
                           <h3 className="text-3xl md:text-6xl font-display font-black text-white tracking-tighter uppercase">Terrou-Bi Resort</h3>
                        </div>
                        <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center text-black font-black text-xl md:text-2xl group-hover:rotate-45 transition-transform">
                           ↗
                        </div>
                     </div>
                  </div>

                  {/* Small Card */}
                  <div className="md:col-span-4 space-y-8 md:space-y-12">
                     <div className="group cursor-pointer relative aspect-square overflow-hidden rounded-[32px] md:rounded-[40px]">
                        <Image src="/assets/gourmet_senegal_dish_1773732578078.png" alt="Featured 2" fill className="object-cover transition-transform duration-[3s] group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <span className="text-white text-[10px] uppercase font-black tracking-widest">Voir le Menu</span>
                        </div>
                     </div>
                     <div className="p-6 border-l-2 border-teranga-500 bg-white/5 rounded-r-3xl">
                        <p className="text-white/60 italic text-base md:text-lg leading-relaxed">
                           "Un moment hors du temps, une cuisine qui parle au cœur avant de parler au ventre."
                        </p>
                        <p className="text-white text-[10px] uppercase font-black tracking-widest mt-4">— Fatou Ndiaye</p>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Footer: Blackout */}
         <footer className="bg-black py-24 md:py-32 px-6 md:px-16 overflow-hidden relative">
            <div className="absolute bottom-0 right-0 opacity-5 translate-y-1/4 pointer-events-none">
               <h2 className="text-[15rem] md:text-[30rem] font-display font-black text-white leading-none">SX</h2>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
               <div className="flex flex-col lg:flex-row items-center justify-between gap-16 py-16 md:py-24 mb-16 border-y border-white/5">
                  <div className="max-w-2xl text-center lg:text-left">
                     <h2 className="text-4xl md:text-7xl font-display font-black text-white leading-[0.9] tracking-tighter mb-8">
                        REJOINDRE <br />
                        <span className="text-teranga-500 italic">LE CERCLE.</span>
                     </h2>
                     <p className="text-white/40 text-base md:text-lg font-light leading-relaxed">
                        Soyez les premiers informés des pépites vérifiées et des expériences exclusives au Sénégal.
                     </p>
                  </div>

                  <div className="w-full lg:max-w-md">
                     <form className="relative group space-y-4">
                        <div className="relative">
                           <input
                              type="email"
                              placeholder="VOTRE EMAIL"
                              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 md:px-8 py-5 md:py-6 text-lg md:text-xl font-display font-black uppercase text-white outline-none focus:border-teranga-500 focus:bg-white/10 transition-all placeholder:text-white/10"
                           />
                           <button className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 bg-teranga-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl font-black tracking-widest text-[9px] md:text-[10px] uppercase hover:bg-white hover:text-black transition-all">
                              S'INSCRIRE
                           </button>
                        </div>
                        <p className="text-[9px] text-white/20 uppercase tracking-widest text-center lg:text-left">
                           Aucun spam. Seule l'authenticité.
                        </p>
                     </form>
                  </div>
               </div>

               <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/10 gap-8">
                  <div className="text-white/20 text-[10px] font-display font-black uppercase tracking-[0.5em]">
                     © 2026 SENXALAT STUDIO • DAKAR
                  </div>
                  <div className="flex gap-12">
                     {['Instagram', 'Twitter', 'LinkedIn'].map(social => (
                        <Link key={social} href="#" className="text-white/40 hover:text-white transition-colors text-[10px] font-display font-black uppercase tracking-[0.3em]">{social}</Link>
                     ))}
                  </div>
               </div>
            </div>
         </footer>
         {/* Concept Modal Overlay */}
         {showConcept && (
            <div className="fixed inset-0 z-[1000] flex items-center justify-center p-8 md:p-24 overflow-hidden">
               <div
                  className="absolute inset-0 bg-black/95 backdrop-blur-3xl animate-fade-in"
                  onClick={() => setShowConcept(false)}
               ></div>

               <div className="relative w-full max-w-5xl aspect-video bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl border border-white/10 animate-scale-up">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-8">
                     <div className="w-24 h-24 rounded-full border-4 border-teranga-500 flex items-center justify-center text-teranga-500 animate-pulse">
                        <span className="text-4xl">▶</span>
                     </div>
                     <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter uppercase">
                        SENXALAT : <br />
                        <span className="text-teranga-500 italic">L'AUTHENTICITÉ VÉRIFIÉE.</span>
                     </h2>
                     <p className="text-white/40 max-w-lg text-xs uppercase font-black tracking-widest leading-relaxed">
                        Imaginez un Sénégal où chaque recommandation est le fruit d'une expérience réelle. <br /><br />
                        À travers notre communauté d'ambassadeurs certifiés, nous combattons les faux avis pour vous offrir le meilleur de la Teranga, sans filtre.
                     </p>
                     <button
                        onClick={() => setShowConcept(false)}
                        className="btn-premium !bg-white !text-black hover:!bg-teranga-500 hover:!text-white mt-8"
                     >
                        FERMER LA VIDÉO
                     </button>
                  </div>

                  {/* Close button top right */}
                  <button
                     onClick={() => setShowConcept(false)}
                     className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                  >
                     ✕
                  </button>
               </div>
            </div>
         )}
      </main>
   );
}
