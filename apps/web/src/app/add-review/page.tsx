'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MOCK_ESTABLISHMENTS } from '@/lib/data';

export default function AddReviewPage() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: Form, 2: Success
  const [activeCategory, setActiveCategory] = useState('RESTAURANT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filtered places based on category and search
  const filteredPlaces = useMemo(() => {
    return MOCK_ESTABLISHMENTS.filter(p => 
      p.category === activeCategory && 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeCategory, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlace || rating === 0 || !content) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
    }, 1500);
  };

  if (step === 2) {
     return (
       <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6 md:p-8 relative overflow-hidden">
         <div className="fixed inset-0 noise pointer-events-none z-[100]"></div>
         <div className="absolute top-[-10%] right-[-10%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-teranga-500/10 blur-[100px] md:blur-[150px] rounded-full"></div>
         
         <div className="relative z-10 max-w-xl text-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-teranga-500 rounded-3xl flex items-center justify-center mx-auto mb-8 md:mb-12 shadow-2xl shadow-teranga-500/20 animate-float">
               <span className="text-white text-4xl md:text-5xl">✨</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-white mb-6 md:mb-8 tracking-tighter uppercase leading-[0.8]">
               MERCI <br />
               <span className="italic opacity-30">POUR VOTRE RÉCIT.</span>
            </h1>
            <p className="text-white/40 text-base md:text-lg font-light mb-12 md:mb-16 leading-relaxed px-4">
               Votre avis a été publié avec succès. Vous venez de gagner <span className="text-teranga-500 font-bold">+5 points</span> de crédibilité sur votre profil.
            </p>
            <Link href="/explorer" className="btn-premium inline-block px-10 md:px-12 py-4 md:py-5 text-xs md:text-sm w-full md:w-auto">
               RETOUR À L'EXPLORATION
            </Link>
         </div>
       </main>
     );
  }

  return (
    <main className="min-h-screen bg-white selection:bg-teranga-500 selection:text-white pb-32">
       <div className="fixed inset-0 noise pointer-events-none z-[100]"></div>

       {/* Simple Minimal Nav */}
       <nav className="h-20 md:h-24 px-6 md:px-16 flex items-center justify-between border-b border-slate-100 bg-white/80 backdrop-blur-3xl sticky top-0 z-[110]">
          <Link href="/" className="flex items-center gap-2">
             <div className="w-8 h-8 md:w-10 md:h-10 bg-slate-900 rounded-lg md:rounded-xl flex items-center justify-center">
                <span className="text-white font-display font-black text-sm md:text-base">S</span>
             </div>
             <span className="text-lg md:text-xl font-display font-black tracking-tighter text-slate-950">SenXalat</span>
          </Link>
          <Link href="/explorer" className="text-[9px] md:text-[10px] font-display font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
             Annuler
          </Link>
       </nav>

       <section className="max-w-4xl mx-auto px-6 md:px-8 pt-16 md:pt-24 overflow-hidden">
          <header className="mb-12 md:mb-20">
             <div className="flex items-center gap-4 mb-4">
                <span className="w-10 md:w-12 h-[1px] bg-teranga-500"></span>
                <span className="text-[9px] md:text-[10px] uppercase font-black tracking-[0.4em] text-teranga-500 font-display">Partage d'expérience</span>
             </div>
             <h1 className="text-4xl md:text-8xl font-display font-black tracking-tighter leading-[0.85] md:leading-[0.8] text-slate-900 uppercase">
                L'AVIS <br />
                <span className="italic opacity-40 text-slate-400">PRÉCIEUX.</span>
             </h1>
          </header>

          <form onSubmit={handleSubmit} className="space-y-24">
             {/* Experience Selector */}
             <div className="space-y-8 md:space-y-12 pb-12 border-b border-slate-100">
                <h3 className="text-[11px] md:text-sm font-black uppercase tracking-[0.2em] text-slate-900">1. Type d'établissement</h3>
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
                   {['RESTAURANT', 'HÔTEL', 'SERVICE', 'LIEU CULTUREL'].map(type => (
                     <button 
                       key={type} 
                       type="button" 
                       onClick={() => {
                         setActiveCategory(type);
                         setSelectedPlace(null);
                         setSearchQuery('');
                       }}
                       className={`px-5 md:px-6 py-2.5 md:py-3 rounded-full border text-[9px] md:text-[10px] font-black tracking-widest transition-all cursor-pointer shrink-0 ${
                         activeCategory === type 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xl' 
                          : 'bg-white text-slate-400 border-slate-200 hover:border-slate-900 hover:text-slate-900'
                       }`}
                     >
                        {type}
                     </button>
                   ))}
                </div>
                
                <div className="pt-8 space-y-8">
                   <div className="flex items-center justify-between">
                      <h2 className="text-xl md:text-2xl font-display font-black text-slate-900 uppercase tracking-tighter">Sélectionnez le lieu</h2>
                      <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">Dakar, Sénégal</p>
                   </div>
                   
                   <div className="relative group">
                      <input 
                        type="text" 
                        placeholder={`RECHERCHER UN ${activeCategory}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl px-12 py-5 font-display font-black text-xs uppercase tracking-widest outline-none focus:border-teranga-500 focus:bg-white transition-all text-slate-950 placeholder:text-slate-300"
                      />
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 transition-opacity">🔍</span>
                   </div>

                   {/* Place Results */}
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-4 scrollbar-custom">
                      {filteredPlaces.length > 0 ? (
                        filteredPlaces.map(place => (
                          <button
                            key={place.id}
                            type="button"
                            onClick={() => setSelectedPlace(place)}
                            className={`flex items-center gap-6 p-6 rounded-3xl border-2 transition-all text-left group ${
                              selectedPlace?.id === place.id 
                                ? 'border-teranga-500 bg-teranga-50/30' 
                                : 'border-slate-50 hover:border-slate-200 bg-slate-50/50'
                            }`}
                          >
                             <div className="relative w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                                <Image src={place.image} alt={place.name} fill className="object-cover" />
                             </div>
                             <div>
                                <h4 className="text-sm font-display font-black text-slate-900 uppercase tracking-tight">{place.name}</h4>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{place.zone}</p>
                             </div>
                             {selectedPlace?.id === place.id && (
                               <div className="ml-auto w-6 h-6 bg-teranga-500 rounded-full flex items-center justify-center">
                                  <span className="text-white text-[10px]">✔</span>
                               </div>
                             )}
                          </button>
                        ))
                      ) : (
                        <div className="col-span-2 py-12 text-center text-slate-300 font-display font-black text-xs uppercase tracking-widest bg-slate-50/30 rounded-3xl border-2 border-dashed border-slate-100">
                           Aucun résultat pour cette recherche
                        </div>
                      )}
                   </div>
                </div>
             </div>

             {/* Star Rating */}
             <div className="space-y-8">
                <h3 className="text-[11px] md:text-sm font-black uppercase tracking-[0.2em] text-slate-900">2. Quelle est votre note ?</h3>
                <div className="flex gap-4">
                   {[1, 2, 3, 4, 5].map(star => (
                     <button 
                       key={star} 
                       type="button" 
                       onMouseEnter={() => setHoverRating(star)}
                       onMouseLeave={() => setHoverRating(0)}
                       onClick={() => setRating(star)}
                       className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl border-2 flex items-center justify-center text-3xl md:text-4xl transition-all cursor-pointer ${
                         (hoverRating || rating) >= star 
                           ? 'border-teranga-500 bg-teranga-500 text-white shadow-xl rotate-3 scale-110' 
                           : 'border-slate-100 text-slate-200 hover:border-slate-300'
                       }`}
                     >
                        ★
                     </button>
                   ))}
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">
                  {rating > 0 ? (['PASSABLE', 'CORRECT', 'TRÈS BIEN', 'EXCEPTIONNEL', 'CHEF-D\'OEUVRE'][rating - 1]) : 'VOTRE APPRÉCIATION'}
                </p>
             </div>

             {/* Content Area */}
             <div className="space-y-8">
                <h3 className="text-[11px] md:text-sm font-black uppercase tracking-[0.2em] text-slate-900">3. Racontez votre moment</h3>
                <textarea 
                  placeholder="Décrivez l'atmosphère..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full min-h-[250px] md:min-h-[300px] bg-slate-50 border-2 border-slate-100 rounded-[32px] md:rounded-[40px] p-8 md:p-12 text-lg md:text-xl font-light leading-relaxed outline-none focus:ring-4 ring-teranga-500/10 focus:border-teranga-500 focus:bg-white transition-all text-slate-950 placeholder:text-slate-300"
                />
             </div>

             {/* Photo Upload Section */}
             {/* Media Upload Section */}
             <div className="space-y-12">
                <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                   <h3 className="text-[11px] md:text-sm font-black uppercase tracking-[0.2em] text-slate-900">4. Preuves visuelles (Photos & Vidéos)</h3>
                   <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Optionnel mais recommandé</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   {/* Photo Upload */}
                   <div className="space-y-6">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Photos (JPEG, PNG)</p>
                      <div className="grid grid-cols-2 gap-4">
                        <label className="aspect-square rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-4 hover:border-teranga-500 hover:bg-teranga-50 group transition-all cursor-pointer">
                           <input type="file" className="hidden" multiple accept="image/*" />
                           <span className="text-3xl group-hover:scale-125 transition-transform">📸</span>
                           <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900">Ajouter des photos</span>
                        </label>
                      </div>
                   </div>

                   {/* Video Upload: Mini-Vlog feature */}
                   <div className="space-y-6">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mini Vlog (MP4, MOV - Max 30s)</p>
                      <label className="aspect-video rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center gap-4 hover:border-teranga-500 hover:bg-teranga-50 group transition-all cursor-pointer relative overflow-hidden">
                         <input type="file" className="hidden" accept="video/*" />
                         <div className="absolute top-4 right-4 bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Wow Feature</div>
                         <span className="text-3xl group-hover:scale-125 transition-transform">🎥</span>
                         <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900">Capturer un moment</span>
                      </label>
                   </div>
                </div>
             </div>

             {/* Credibility Info */}
             <div className="glass-card-dark rounded-[40px] p-12 flex items-center gap-8 md:gap-12 text-white border-none shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-teranga-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="text-5xl animate-float relative z-10">🛡️</div>
                <div className="relative z-10">
                   <h4 className="text-xl font-display font-black mb-2 tracking-tight">VOTRE SCORE COMPTE.</h4>
                   <p className="text-white/40 text-sm font-light leading-relaxed max-w-sm">
                      En publiant cet avis, vous gagnez <span className="text-teranga-500 font-bold">+5 points</span> de crédibilité. Les récits détaillés sont prioritaires.
                   </p>
                </div>
             </div>

             <div className="pt-12">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`btn-premium w-full text-center py-6 md:py-8 text-lg md:text-xl shadow-2xl transition-all ${
                    isSubmitting ? 'opacity-50 cursor-wait' : 'hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                   {isSubmitting ? 'PUBLICATION...' : "PUBLIER L'AVIS"}
                </button>
             </div>
          </form>
       </section>
    </main>
  );
}
