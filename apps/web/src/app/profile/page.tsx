"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-white selection:bg-teranga-500 selection:text-white pb-32">
       <Header />
       <div className="fixed inset-0 noise pointer-events-none z-[100]"></div>

       <section className="pt-32 md:pt-40 max-w-7xl mx-auto px-6 md:px-16 overflow-hidden">
          <Link href="/" className="inline-flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors mb-8 md:mb-12">
             ← Retour à l&apos;accueil
          </Link>
          {/* Hero Profile Card */}
          <div className="relative mb-16 md:mb-24 group">
             <div className="absolute inset-0 bg-atlantic-500/5 blur-[100px] md:blur-[120px] rounded-full"></div>
             <div className="relative glass-card rounded-[40px] md:rounded-[60px] p-8 md:p-20 flex flex-col lg:flex-row items-center gap-12 md:gap-16 overflow-hidden">
                <div className="relative">
                    <div className="w-48 h-48 rounded-[48px] bg-slate-100 overflow-hidden border-4 border-white shadow-2xl transition-all duration-700 group-hover:rotate-6 group-hover:scale-105">
                       <Image 
                          src="/assets/profile_fatou.png" 
                          alt="Fatou Ndiaye" 
                          fill 
                          className="object-cover rounded-[44px]"
                       />
                    </div>
                   <div className="absolute -bottom-4 -right-4 bg-teranga-500 text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl shadow-teranga-500/20 font-black text-xl animate-float">
                      ★
                   </div>
                </div>

                 <div className="flex-1 text-center lg:text-left">
                    <div className="flex flex-col lg:flex-row items-center gap-3 md:gap-4 mb-4">
                       <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 tracking-tighter">FATOU NDIAYE.</h1>
                       <span className="px-4 py-1.5 bg-slate-900 text-white text-[9px] md:text-[10px] font-black uppercase tracking-widest rounded-full">Ambassadrice</span>
                    </div>
                     <p className="text-base md:text-xl text-slate-400 font-light max-w-xl mb-8 leading-relaxed">
                        Exploratrice de pépites sénégalaises. Je recherche l&apos;authenticité dans chaque établissement et l&apos;excellence dans chaque service.
                     </p>
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 md:gap-12">
                       <div className="text-center lg:text-left">
                          <span className="block text-3xl md:text-4xl font-display font-black text-slate-900">42</span>
                          <span className="text-[9px] md:text-[10px] uppercase font-black tracking-widest text-slate-300">Avis Certifiés</span>
                       </div>
                       <div className="w-[1px] h-10 md:h-12 bg-slate-100 hidden sm:block"></div>
                       <div className="text-center lg:text-left">
                          <span className="block text-3xl md:text-4xl font-display font-black text-slate-900">128</span>
                          <span className="text-[9px] md:text-[10px] uppercase font-black tracking-widest text-slate-300">Photos</span>
                       </div>
                       <div className="w-[1px] h-10 md:h-12 bg-slate-100 hidden sm:block"></div>
                       <div className="text-center lg:text-left">
                          <span className="block text-3xl md:text-4xl font-display font-black text-teranga-500">98</span>
                          <span className="text-[9px] md:text-[10px] uppercase font-black tracking-widest text-teranga-500">Score de Crédibilité</span>
                       </div>
                    </div>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
             {/* Activity Timeline */}
             <div className="lg:col-span-8 space-y-16 md:space-y-24">
                <div className="flex items-end justify-between border-b border-slate-100 pb-8 overflow-hidden">
                   <h2 className="text-3xl md:text-4xl font-display font-black tracking-tighter text-slate-900">ACTIVITÉ RÉCENTE.</h2>
                   <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-300">Dernière mise à jour • 2H</span>
                </div>

                {[1, 2, 3].map(i => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                       <div className="w-full md:w-64 aspect-square md:aspect-[4/5] bg-slate-100 rounded-[32px] md:rounded-[40px] overflow-hidden relative shrink-0">
                          <Image src={i % 2 === 0 ? "/assets/gourmet_senegal_dish_1773732578078.png" : "/assets/dakar_hero_cinematic_1773732563833.png"} alt="Activity" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                       </div>
                       <div className="flex-1 md:pt-4 w-full">
                          <div className="flex items-center justify-between mb-4">
                             <span className="text-[9px] md:text-[10px] font-display font-black uppercase tracking-[0.3em] text-teranga-500">
                                {i === 1 ? 'Restaurant • Luma Plateau' : i === 2 ? 'Hôtel • Terrou-Bi' : 'Culture • Musée MCN'}
                             </span>
                             <div className="flex text-teranga-500 font-bold text-xs">★★★★★</div>
                          </div>
                          <h3 className="text-2xl md:text-3xl font-display font-black tracking-tighter text-slate-900 mb-4 md:mb-6 group-hover:text-teranga-500 transition-colors">
                            {i === 1 ? 'Une redécouverte du Thiof.' : i === 2 ? "L'élégance au bord de l'eau." : 'Le secret le mieux gardé.'}
                          </h3>
                          <p className="text-base md:text-lg text-slate-500 font-light leading-relaxed mb-6 md:mb-8 line-clamp-3">
                             &quot;Le service a été d&apos;une fluidité exemplaire. La carte des vins sénégalais (version jus locaux infusés) est une véritable prouesse gastronomique. Je recommande vivement...&quot;
                          </p>
                          <div className="flex items-center gap-6 md:gap-8">
                             <div className="flex items-center gap-2">
                                <span className="text-xs">💬</span>
                                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">12 COMMENTAIRES</span>
                             </div>
                             <div className="flex items-center gap-2">
                                <span className="text-xs">🛡️</span>
                                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">VÉRIFIÉ</span>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
                ))}
             </div>

             {/* Sidebar Info */}
             <div className="lg:col-span-4 space-y-8 md:space-y-12">
                <div className="p-8 md:p-12 bg-slate-950 rounded-[32px] md:rounded-[40px] text-white overflow-hidden relative group">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                      <span className="text-6xl md:text-8xl">👑</span>
                   </div>
                   <h4 className="text-[10px] md:text-sm font-black uppercase tracking-widest text-teranga-500 mb-6">Badge Prestige</h4>
                   <h3 className="text-2xl md:text-3xl font-display font-black mb-6 md:mb-8 leading-tight tracking-tighter">AMBASSADRICE PLATINUM.</h3>
                   <p className="text-white/40 text-[10px] md:text-xs font-light leading-relaxed mb-8 md:mb-12">
                      Vos avis ont aidé plus de <span className="text-white font-bold">12,000 personnes</span> à Dakar ce mois-ci. Merci de contribuer à l&apos;excellence locale.
                   </p>
                   <button className="w-full py-4 text-[9px] md:text-[10px] border-2 border-white/10 rounded-full font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                      VOIR LES AVANTAGES
                   </button>
                </div>

                <div className="p-8 md:p-12 border border-slate-100 rounded-[32px] md:rounded-[40px]">
                   <h4 className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-300 mb-8">Statistiques de Visites</h4>
                   <div className="space-y-6">
                      {[
                        { label: 'Restaurants Plateau', value: '18' },
                        { label: 'Lounges Almadies', value: '12' },
                        { label: 'Hotels Dakar', value: '5' },
                        { label: 'Lieux Insolites', value: '7' },
                      ].map(stat => (
                        <div key={stat.label} className="flex items-center justify-between">
                           <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-400">{stat.label}</span>
                           <span className="text-base md:text-lg font-display font-black text-slate-900">{stat.value}</span>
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
