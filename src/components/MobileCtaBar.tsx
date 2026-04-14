import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { Link } from 'react-router-dom';

export const MobileCtaBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] flex h-[72px] shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <a
        href="tel:+15145076847"
        className="flex-1 bg-red text-white flex items-center justify-center gap-3 font-bold text-sm uppercase tracking-wider"
      >
        <Phone className="w-5 h-5" />
        {t('Call Now', 'Appeler')}
      </a>
      <Link
        to="/contact"
        className="flex-1 bg-black text-white flex items-center justify-center gap-3 font-bold text-sm uppercase tracking-wider border-l border-white/10"
      >
        <MessageSquare className="w-5 h-5" />
        {t('Free Quote', 'Devis Gratuit')}
      </Link>
    </div>
  );
};
