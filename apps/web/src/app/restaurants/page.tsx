"use client";

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import InteractiveMap from '@/components/InteractiveMap';

import { MOCK_ESTABLISHMENTS } from '@/lib/data';

function ListingContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  // Mapping slugs to categories
  const slugMap: { [key: string]: string } = {
    'hotel': 'HÔTEL',
    'restaurant': 'RESTAURANT',
    'culture': 'CULTURE',
    'service': 'SERVICE'
  };

  const initialCat = categoryParam ? (slugMap[categoryParam.toLowerCase()] || 'TOUT') : 'TOUT';
  
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [activeZone, setActiveZone] = useState('TOUT');
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(slugMap[categoryParam.toLowerCase()] || 'TOUT');
    }
  }, [categoryParam]);

  const filteredData = MOCK_ESTABLISHMENTS.filter(item => {
    const catMatch = activeCategory === 'TOUT' || item.category === activeCategory;
    const zoneMatch = activeZone === 'TOUT' || item.zone === activeZone;
    return catMatch && zoneMatch;
  });

  const categories = ['TOUT', 'HÔTEL', 'RESTAURANT', 'SERVICE', 'CULTURE'];
  const zones = ['TOUT', 'Plateau', 'Almadies', 'Corniche Ouest', 'Ouakam', 'Point E', 'Saly'];

  return (
    <>
       <section className="pt-32 md:pt-40 pb-32 px-6 md:px-16 max-w-[1800px] mx-auto overflow-hidden">
          <Link href="/explorer" className="inline-flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors mb-8 md:mb-12">
             ← Retour à l'Exploration
          </Link>
          <header className="mb-12 md:mb-24">
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 md:gap-8 mb-6 md:mb-4">
                 <div className="flex items-center gap-4">
                    <span className="w-10 md:w-12 h-[1px] bg-teranga-500"></span>
                    <span className="text-[9px] md:text-[10px] uppercase font-black tracking-[0.4em] text-teranga-500">
                      Sénégal • {filteredData.length} pépites
                    </span>
                 </div>
                 <Link href="/add-review" className="btn-premium !bg-slate-900 !py-3 !px-6 text-[9px] md:text-[10px] shadow-none hover:!bg-teranga-500 flex items-center gap-2 w-full md:w-auto justify-center">
                    <span className="text-base md:text-lg">✍️</span> Partager mon avis
                 </Link>
              </div>
             <h1 className="text-4xl md:text-8xl font-display font-black tracking-tighter leading-[0.85] md:leading-[0.8] text-slate-900 uppercase">
                L'EXCEPTION <br />
                <span className="italic opacity-20">SÉNÉGALAISE.</span>
             </h1>
          </header>

          {/* Search & Filter Utility Bar */}
          <div className="space-y-8 md:space-y-12 mb-16 md:mb-24">
             <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start lg:items-center justify-between">
                <div className="relative w-full lg:max-w-xl group">
                   <input 
                     type="text" 
                     placeholder="RECHERCHER..." 
                     className="w-full bg-slate-50/50 backdrop-blur-md border-2 border-slate-100 rounded-2xl px-12 py-4 md:py-5 font-display font-black text-[10px] md:text-xs uppercase tracking-widest outline-none focus:border-teranga-500 focus:bg-white transition-all shadow-sm text-slate-900 placeholder:text-slate-300"
                   />
                   <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300">🔍</span>
                </div>
                
                <div className="flex items-center gap-4 w-full md:w-auto">
                   <button 
                     onClick={() => setShowMap(!showMap)}
                     className={`w-full md:w-auto px-6 md:px-8 py-4 md:py-5 rounded-full font-display font-black text-[9px] md:text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 border ${
                       showMap ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-900 border-slate-200 hover:border-slate-900'
                     }`}
                   >
                     <span>{showMap ? 'VOIR LA LISTE' : 'SUR LA CARTE'}</span>
                     <span className="text-base md:text-lg">🗺️</span>
                   </button>
                </div>
             </div>

             <div className="flex flex-col gap-8 bg-slate-50/50 p-8 rounded-[40px] border border-slate-100 backdrop-blur-sm">
                <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-4 flex-shrink-0">Catégories :</span>
                   {categories.map(cat => (
                     <button 
                       key={cat} 
                       onClick={() => setActiveCategory(cat)}
                       className={`px-6 py-3 rounded-xl border text-[9px] font-display font-black uppercase tracking-widest transition-all cursor-pointer flex-shrink-0 ${
                         activeCategory === cat ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-900 hover:text-slate-900'
                       }`}
                     >
                        {cat}
                     </button>
                   ))}
                </div>
                <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-4 flex-shrink-0">Zones :</span>
                   {zones.map(zone => (
                     <button 
                       key={zone} 
                       onClick={() => setActiveZone(zone)}
                       className={`px-6 py-3 rounded-xl border text-[9px] font-display font-black uppercase tracking-widest transition-all cursor-pointer flex-shrink-0 ${
                         activeZone === zone ? 'bg-teranga-500 text-white border-teranga-500 shadow-xl' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-900 hover:text-slate-900'
                       }`}
                     >
                        {zone}
                     </button>
                   ))}
                </div>
             </div>
          </div>

          {showMap ? (
            <div className="h-[60vh] md:h-[70vh] rounded-[32px] md:rounded-[60px] overflow-hidden shadow-2xl border border-slate-100 relative group">
               <InteractiveMap establishments={filteredData} />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-24">
               {filteredData.map((res, i) => (
                 <Link 
                   href={`/restaurants/${res.id}`} 
                   key={res.id} 
                   className="group block animate-slide-up"
                   style={{ animationDelay: `${i * 0.1}s` }}
                 >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] md:rounded-[40px] mb-6 md:mb-8 bg-slate-100">
                       <Image 
                         src={res.image} 
                         alt={res.name} 
                         fill 
                         className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       
                       <div className="absolute top-4 left-4 md:top-6 md:left-6 flex flex-col gap-2">
                           <div className="flex items-center gap-2">
                              {res.verified && (
                                <div className="px-2.5 md:px-3 py-1 bg-white text-slate-900 text-[8px] md:text-[9px] font-display font-black uppercase tracking-widest rounded-full shadow-xl flex items-center gap-1.5 md:gap-2 border border-slate-100">
                                   <span className="text-emerald-500 text-xs shadow-none">✔</span> Vérifié
                                </div>
                              )}
                              <div className="px-2.5 md:px-3 py-1 bg-slate-900 text-white text-[8px] md:text-[9px] font-display font-black uppercase tracking-widest rounded-full shadow-lg">
                                 {res.category}
                              </div>
                           </div>
                           {res.price && (
                             <div className="w-fit px-2.5 md:px-3 py-1 bg-teranga-500 text-white text-[9px] md:text-[10px] font-display font-black uppercase tracking-widest rounded-full shadow-lg">
                                {res.price}
                             </div>
                           )}
                       </div>

                       <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                          <div className="btn-premium w-full text-center !py-3 !text-[9px] md:text-[10px]">
                             DÉCOUVRIR
                          </div>
                       </div>
                    </div>

                    <div className="px-1 md:px-2">
                       <div className="flex items-center justify-between mb-2 md:mb-3">
                          <span className="text-[9px] md:text-[10px] font-display font-black uppercase tracking-[0.2em] text-slate-400">
                             {res.zone} • {res.tags[0]}
                          </span>
                          <div className="flex items-center gap-1">
                             <span className="text-teranga-500">★</span>
                             <span className="text-xs md:text-sm font-display font-black">{res.rating}</span>
                          </div>
                       </div>
                       <h3 className="text-2xl md:text-3xl font-display font-black tracking-tighter text-slate-900 mb-2 uppercase">
                          {res.name}
                       </h3>
                       <div className="flex flex-wrap gap-2 opacity-100 md:opacity-40 group-hover:opacity-100 transition-opacity">
                          {res.tags.map(tag => (
                            <span key={tag} className="text-[8px] md:text-[9px] font-display font-black uppercase tracking-widest border border-slate-200 px-1.5 md:px-2 py-0.5 rounded">
                               {tag}
                            </span>
                          ))}
                       </div>
                    </div>
                 </Link>
               ))}
            </div>
          )}
       </section>
    </>
  );
}

export default function EstablishmentListing() {
  return (
    <main className="min-h-screen bg-white selection:bg-teranga-500 selection:text-white">
       <Header />
       <div className="fixed inset-0 noise pointer-events-none z-50"></div>
       <Suspense fallback={<div className="pt-40 text-center uppercase font-black text-xs tracking-widest opacity-20">Chargement des pépites...</div>}>
         <ListingContent />
       </Suspense>
    </main>
  );
}
