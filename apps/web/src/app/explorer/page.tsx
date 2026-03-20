"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';

const CATEGORIES = [
  { name: 'HOTELS & LUXE', slug: 'hotel', count: '12 ESCALES', icon: '🏨', color: 'bg-slate-900', dark: true },
  { name: 'GASTRONOMIE', slug: 'restaurant', count: '24 TABLES', icon: '🍽️', color: 'bg-teranga-50' },
  { name: 'LIEUX & CULTURE', slug: 'culture', count: '15 SITES', icon: '🏛️', color: 'bg-slate-50' },
  { name: 'SERVICES PRO', slug: 'service', count: '10 EXPERTS', icon: '💎', color: 'bg-slate-50' },
];

export default function ExplorerPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-teranga-500 selection:text-white pb-32">
       <Header />
       <div className="fixed inset-0 noise pointer-events-none z-[100]"></div>

        {/* Local City Filters (Refinement) */}
        <div className="fixed top-24 left-0 right-0 z-[110] h-16 bg-white/40 backdrop-blur-md border-b border-slate-100 flex items-center justify-start md:justify-center px-6 md:px-8 overflow-x-auto no-scrollbar">
           <div className="flex items-center gap-8 md:gap-12 text-slate-400 min-w-max">
              {['DAKAR', 'SAINT-LOUIS', 'SALLY', 'CAP SKIRRING', 'ZIGUINCHOR'].map(city => (
                <button key={city} className="text-[9px] font-display font-black uppercase tracking-[0.3em] hover:text-slate-900 transition-colors cursor-pointer relative group">
                   {city}
                   <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-teranga-500 transition-all group-hover:w-full"></span>
                </button>
              ))}
           </div>
        </div>

       <section className="pt-40 max-w-7xl mx-auto px-6 md:px-16 overflow-hidden">
          <header className="mb-20 md:mb-32">
             <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="w-10 md:w-12 h-[1px] bg-teranga-500"></span>
                <span className="text-[9px] md:text-[10px] uppercase font-black tracking-[0.4em] md:tracking-[0.5em] text-teranga-500">Explorer le Sénégal</span>
             </div>
             <h1 className="text-5xl md:text-[7.5rem] font-display font-black tracking-tighter leading-[0.85] md:leading-[0.8] text-slate-900 uppercase">
                {"TOUT L'EXQUIS.".split(' ').map((word, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {word.includes('EXQUIS') ? <span className="italic opacity-40 text-slate-400">{word}</span> : word}
                  </React.Fragment>
                ))}
             </h1>
          </header>

          {/* Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-32 md:mb-40">
             {CATEGORIES.map((cat, i) => (
               <Link 
                 href={`/restaurants?category=${cat.slug}`}
                 key={cat.name} 
                 className={`group cursor-pointer p-8 md:p-12 rounded-[40px] md:rounded-[60px] ${cat.color} ${cat.dark ? 'text-white' : 'text-slate-900'} transition-all duration-700 hover:-translate-y-4 hover:shadow-2xl`}
               >
                  <div className="text-4xl md:text-5xl mb-8 md:mb-12 animate-float" style={{ animationDelay: `${i * 0.2}s` }}>{cat.icon}</div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-40">{cat.count}</h4>
                  <h3 className="text-xl md:text-2xl font-display font-black tracking-tighter">{cat.name}</h3>
               </Link>
             ))}
          </div>

          {/* TOP XALAT - The Elite Selection */}
          <div className="space-y-16">
             <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-slate-100 pb-12 gap-8">
                <div>
                   <h2 className="text-5xl font-display font-black tracking-tighter text-slate-900 uppercase mb-4">TOP XALAT.</h2>
                   <p className="text-[10px] font-black uppercase tracking-[0.4em] text-teranga-500">Le Panthéon de l&apos;excellence dakaroise</p>
                </div>
                <Link href="/restaurants" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 mb-2 transition-colors flex items-center gap-3 group">
                   Voir le classement complet
                   <span className="w-8 h-[1px] bg-slate-200 group-hover:w-12 group-hover:bg-slate-900 transition-all"></span>
                </Link>
             </div>
 
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                {[
                  { name: 'TERROU-BI', cat: 'HÔTEL & SPA', img: '/assets/hotel_luxury.png', rank: 'GOLD', color: 'from-amber-400 to-amber-600' },
                  { name: 'LE LAGON 1', cat: 'RESTAURANT', img: '/assets/dakar_hero_cinematic_1773732563833.png', rank: 'SILVER', color: 'from-slate-300 to-slate-500' },
                  { name: 'PULLMAN TERANGA', cat: 'HÔTEL', img: '/assets/hotel_luxury.png', rank: 'BRONZE', color: 'from-orange-400 to-orange-700' }
                ].map((item, i) => (
                  <Link href="/restaurants/1" key={i} className="group block relative">
                     <div className="relative aspect-[4/5] rounded-[40px] md:rounded-[60px] overflow-hidden mb-6 md:mb-8 shadow-2xl transition-transform duration-700 group-hover:-translate-y-4">
                        <Image src={item.img} alt={item.name} fill className="object-cover transition-transform duration-[2s] group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                        
                        {/* Rank Badge */}
                        <div className={`absolute top-6 left-6 md:top-8 md:left-8 bg-gradient-to-br ${item.color} text-white px-4 md:px-6 py-1.5 md:py-2 rounded-xl md:rounded-2xl text-[8px] md:text-[9px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2`}>
                           <span className="text-base md:text-lg">🏆</span> {item.rank} XALAT
                        </div>

                        <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12 md:right-12">
                           <span className="text-teranga-500 text-[9px] md:text-[10px] font-black uppercase tracking-widest block mb-1">Dakar • {item.cat}</span>
                           <h3 className="text-2xl md:text-4xl font-display font-black text-white tracking-tighter uppercase leading-none">{item.name}.</h3>
                        </div>
                     </div>
                  </Link>
                ))}
             </div>
          </div>
          {/* Personalized Recommendations */}
          <div className="pt-24 md:pt-32 pb-16">
             <div className="glass-card rounded-[40px] md:rounded-[60px] p-8 md:p-20 border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-teranga-500/5 blur-[80px] md:blur-[100px] rounded-full animate-float"></div>
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
                   <div>
                      <div className="flex items-center gap-4 mb-6 md:mb-8">
                         <span className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white text-lg md:text-xl">🧠</span>
                         <span className="text-[9px] md:text-[10px] uppercase font-black tracking-[0.4em] text-slate-400">Intelligence Prédictive</span>
                      </div>
                      <h2 className="text-3xl md:text-6xl font-display font-black tracking-tighter text-slate-900 uppercase mb-6 md:mb-8">
                         {'RECOMMANDÉ POUR VOUS.'.split(' ').map((word, i) => (
                           <React.Fragment key={i}>
                             {word === 'POUR' && <br className="hidden md:block" />}
                             <span className={word === 'VOUS.' ? 'text-teranga-500 italic' : ''}>{word}{' '}</span>
                           </React.Fragment>
                         ))}
                      </h2>
                      <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-md mb-8 md:mb-12">
                         Basé sur vos visites à <strong>Almadies</strong> et votre intérêt pour la <strong>gastronomie fusion</strong>.
                      </p>
                      <button className="btn-premium px-10 md:px-12 py-4 md:py-5 text-[9px] md:text-[10px] w-full md:w-auto">AFFINER MON PROFIL</button>
                   </div>
                   
                   <div className="grid grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
                      {[
                        { name: 'O PALAIS', zone: 'PLATEAU', img: '/assets/gourmet_senegal_dish_1773732578078.png' },
                        { name: 'SECRET GARDEN', zone: 'ALMADIES', img: '/assets/hotel_luxury.png' }
                      ].map((rec, i) => (
                        <div key={i} className="group/item cursor-pointer">
                           <div className="relative aspect-square rounded-[24px] md:rounded-[40px] overflow-hidden mb-4 md:mb-6 shadow-xl">
                              <Image src={rec.img} alt={rec.name} fill className="object-cover transition-transform duration-700 group-hover/item:scale-110" />
                              <div className="absolute top-3 right-3 md:top-4 md:right-4 backdrop-blur-md bg-white/20 border border-white/30 text-white text-[7px] md:text-[8px] font-black uppercase tracking-widest px-2 md:px-3 py-1 rounded-full">
                                 98%
                              </div>
                           </div>
                           <h4 className="text-xs md:text-sm font-display font-black text-slate-900 uppercase truncate">{rec.name}</h4>
                           <p className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-400 mt-1">{rec.zone}</p>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>
       </section>
    </main>
  );
}
