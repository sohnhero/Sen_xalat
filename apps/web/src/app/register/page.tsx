import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function RegisterPage() {
  return (
    <main className="h-screen bg-slate-950 flex flex-col lg:flex-row overflow-hidden selection:bg-teranga-500 selection:text-white">
       <div className="fixed inset-0 noise pointer-events-none z-[100]"></div>

       {/* Left Side: Cinematic immersion */}
       <div className="hidden lg:flex lg:w-1/2 h-full relative bg-black items-center justify-center p-24 overflow-hidden border-r border-white/5">
          <Image 
            src="/assets/dakar_coastline_abstract_1773732596808.png" 
            alt="Dakar Backdrop" 
            fill 
            className="object-cover opacity-50 scale-110 animate-float"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-teranga-900/40 via-black to-black"></div>
          
          <div className="relative z-10 max-w-lg text-center lg:text-left">
             <Link href="/" className="inline-block mb-16 group">
                <div className="w-16 h-16 bg-teranga-500 rounded-2xl flex items-center justify-center transition-all duration-700 group-hover:rotate-[15deg] group-hover:scale-110 shadow-2xl shadow-teranga-500/20">
                   <span className="text-white font-display font-black text-3xl">S</span>
                </div>
             </Link>
             <h2 className="text-5xl md:text-7xl font-display font-black text-white leading-[0.8] tracking-tighter mb-12 animate-slide-up">
                FAITES <br /> 
                <span className="text-teranga-500">PARTIE</span> <br /> 
                <span className="italic opacity-30">DU CERCLE.</span>
             </h2>
             <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <div className="flex gap-6 items-start text-left">
                   <span className="text-teranga-500 font-display font-black">01.</span>
                   <p className="text-white/60 font-light text-lg">Accédez aux tables les plus exclusives de Dakar avant tout le monde.</p>
                </div>
                <div className="flex gap-6 items-start text-left">
                   <span className="text-teranga-500 font-display font-black">02.</span>
                   <p className="text-white/60 font-light text-lg">Partagez vos récits et augmentez votre score de crédibilité.</p>
                </div>
             </div>
          </div>

          <div className="absolute bottom-12 left-12 right-12 flex justify-between items-center text-white/20">
             <span className="text-[10px] font-black uppercase tracking-[0.5em]">SENXALAT STUDIO © 2026</span>
             <span className="text-[10px] font-black uppercase tracking-[0.3em]">DAKAR • SENEGAL</span>
          </div>
       </div>

       {/* Right Side: High-Detail Registration Form */}
       <div className="flex-1 h-full flex items-center justify-center p-8 md:p-16 lg:p-24 bg-white relative">
          <div className="w-full max-w-sm">
             <div className="flex items-center justify-between mb-12">
                <Link href="/" className="lg:hidden w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center">
                   <span className="text-white font-display font-black">S</span>
                </Link>
                <Link 
                  href="/" 
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors group/back"
                >
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform group-hover/back:-translate-x-1">
                      <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                   </svg>
                   Retour à l'accueil
                </Link>
             </div>

             <header className="mb-12 text-center lg:text-left">
                <h1 className="text-4xl font-display font-black text-slate-900 mb-4 tracking-tighter uppercase">Créer un compte.</h1>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-relaxed">
                   Rejoignez la première communauté de confiance <br /> gastronomique au Sénégal.
                </p>
             </header>

             <form className="space-y-6">
                <div className="group relative">
                   <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 block mb-4 group-focus-within:text-teranga-500 transition-colors">Nom complet</label>
                   <input 
                     type="text" 
                     placeholder="DOUDOUE FALL" 
                     className="w-full bg-transparent border-b border-slate-200 focus:border-teranga-500 pb-4 text-sm font-display font-black uppercase outline-none transition-all placeholder:text-slate-200 text-slate-950"
                   />
                </div>

                <div className="group relative">
                   <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 block mb-4 group-focus-within:text-teranga-500 transition-colors">E-mail</label>
                   <input 
                     type="email" 
                     placeholder="HELLO@STUDIO.SN" 
                     className="w-full bg-transparent border-b border-slate-200 focus:border-teranga-500 pb-4 text-sm font-display font-black uppercase outline-none transition-all placeholder:text-slate-200 text-slate-950"
                   />
                </div>

                <div className="group relative">
                   <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 block mb-4 group-focus-within:text-teranga-500 transition-colors">Mot de passe</label>
                   <input 
                     type="password" 
                     placeholder="••••••••••••" 
                     className="w-full bg-transparent border-b border-slate-200 focus:border-teranga-500 pb-4 text-sm font-display font-black outline-none transition-all placeholder:text-slate-200 text-slate-950"
                   />
                </div>

                <div className="pt-8">
                   <button type="submit" className="btn-premium w-full text-center hover:scale-105 active:scale-95 shadow-2xl shadow-teranga-500/30">
                      REJOINDRE MAINTENANT
                   </button>
                   <p className="text-center text-[9px] font-black uppercase tracking-widest text-slate-300 mt-8 leading-loose">
                      En continuant, vous acceptez nos <Link href="/conditions" className="text-slate-900 underline underline-offset-4 decoration-teranga-500">conditions d'utilisation</Link> <br /> et notre politique de confidentialité.
                   </p>
                </div>
             </form>

             <div className="mt-16 pt-8 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">DÉJÀ MEMBRE ?</span>
                <Link href="/login" className="text-[10px] font-display font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 hover:text-teranga-500 hover:border-teranga-500 transition-all">
                   SE CONNECTER
                </Link>
             </div>
          </div>
       </div>
    </main>
  );
}
