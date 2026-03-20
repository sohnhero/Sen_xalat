'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    'nav.explorer': 'Explorer',
    'nav.establishments': 'Établissements',
    'nav.writeReview': 'Écrire un avis',
    'nav.profile': 'Mon Profil',
    'explorer.title': 'Explorer le Sénégal',
    'explorer.hero': 'TOUT L\'EXQUIS.',
    'explorer.topXalat': 'TOP XALAT.',
    'explorer.topXalatSub': 'Le Panthéon de l\'excellence dakaroise',
    'explorer.viewFullRanking': 'Voir le classement complet',
    'explorer.recommended': 'RECOMMANDÉ POUR VOUS.',
    'explorer.predictive': 'Intelligence Prédictive',
    'explorer.match': 'Match',
    'explorer.refineProfile': 'AFFINER MON PROFIL',
    'profile.ambassador': 'Ambassadrice',
    'profile.certifiedReviews': 'Avis Certifiés',
    'profile.photos': 'Photos',
    'profile.credibilityScore': 'Score de Crédibilité',
    'profile.recentActivity': 'ACTIVITÉ RÉCENTE.',
    'profile.lastUpdate': 'Dernière mise à jour',
    'profile.prestigeBadge': 'Badge Prestige',
    'profile.platinumAmbassador': 'AMBASSADRICE PLATINUM.',
    'profile.viewBenefits': 'VOIR LES AVANTAGES',
    'profile.visitStats': 'Statistiques de Visites',
    'profile.backToHome': 'Retour à l\'accueil',
    'profile.bio': 'Exploratrice de pépites sénégalaises. Je recherche l\'authenticité dans chaque établissement et l\'excellence dans chaque service.',
  },
  en: {
    'nav.explorer': 'Explore',
    'nav.establishments': 'Places',
    'nav.writeReview': 'Write a Review',
    'nav.profile': 'My Profile',
    'explorer.title': 'Explore Senegal',
    'explorer.hero': 'ALL EXQUISITE.',
    'explorer.topXalat': 'TOP XALAT.',
    'explorer.topXalatSub': 'The Pantheon of Dakar excellence',
    'explorer.viewFullRanking': 'View full ranking',
    'explorer.recommended': 'RECOMMENDED FOR YOU.',
    'explorer.predictive': 'Predictive Intelligence',
    'explorer.match': 'Match',
    'explorer.refineProfile': 'REFINE MY PROFILE',
    'profile.ambassador': 'Ambassador',
    'profile.certifiedReviews': 'Certified Reviews',
    'profile.photos': 'Photos',
    'profile.credibilityScore': 'Credibility Score',
    'profile.recentActivity': 'RECENT ACTIVITY.',
    'profile.lastUpdate': 'Last update',
    'profile.prestigeBadge': 'Prestige Badge',
    'profile.platinumAmbassador': 'PLATINUM AMBASSADOR.',
    'profile.viewBenefits': 'VIEW BENEFITS',
    'profile.visitStats': 'Visit Statistics',
    'profile.backToHome': 'Back to Home',
    'profile.bio': 'Explorer of Senegalese gems. I look for authenticity in every establishment and excellence in every service.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
