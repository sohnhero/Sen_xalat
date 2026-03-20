'use client';

import React from 'react';

export default function AISummary({ establishmentName }: { establishmentName: string }) {
  return (
    <div className="relative group overflow-hidden rounded-[40px] p-10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white border border-white/5 shadow-2xl">
       {/* Animated AI Glow */}
       <div className="absolute -top-24 -right-24 w-64 h-64 bg-teranga-500/20 blur-[80px] rounded-full animate-pulse"></div>
       <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>

       <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
             <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-xl backdrop-blur-xl border border-white/10">
                🤖
             </div>
             <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-teranga-500 mb-1">Intelligence Artificielle</h4>
                <h3 className="text-sm font-display font-black uppercase tracking-widest text-white/90">Synthèse Xalat</h3>
             </div>
          </div>

          <div className="space-y-6">
             <p className="text-lg font-light leading-relaxed text-white/70 italic">
                "D'après l'analyse de 128 avis récents, <strong>{establishmentName}</strong> se distingue par son atmosphère feutrée et la précision chirurgicale de son service. Les clients plébiscitent particulièrement la vue panoramique et l'innovation culinaire constante."
             </p>
             
             <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
                <div>
                   <span className="block text-[8px] font-black uppercase tracking-widest text-white/30 mb-2">Points Forts</span>
                   <ul className="space-y-2">
                      {['Service d\'exception', 'Cadre unique', 'Saisonnalité'].map(point => (
                        <li key={point} className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                           <span className="w-1 h-1 rounded-full bg-emerald-500"></span> {point}
                        </li>
                      ))}
                   </ul>
                </div>
                <div>
                   <span className="block text-[8px] font-black uppercase tracking-widest text-white/30 mb-2">Verdict IA</span>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-teranga-500 animate-pulse">
                      HAUTEMENT RECOMMANDÉ
                   </p>
                </div>
             </div>
          </div>
       </div>

       {/* Scanline Animation */}
       <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="w-full h-[2px] bg-teranga-500 absolute top-0 animate-scan"></div>
       </div>
    </div>
  );
}
