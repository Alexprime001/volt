import React, { useState, useEffect } from 'react';
import { X, Zap } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

export const ExitIntentPopup: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 10 && !sessionStorage.getItem('exit_popup_shown')) {
        setIsOpen(true);
        sessionStorage.setItem('exit_popup_shown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-charcoal w-full max-w-lg rounded-2xl overflow-hidden shadow-3xl border border-white/10"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-10 text-center space-y-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red/10 rounded-full mb-4">
                <Zap className="w-10 h-10 text-red" />
              </div>
              <h2 className="text-3xl font-heading font-extrabold text-white">
                {t('Wait! Before You Go...', 'Attendez ! Avant de partir...')}
              </h2>
              <p className="text-gray-400 text-lg">
                {t(
                  'Get a FREE Electrical Safety Inspection with your first quote request.',
                  'Obtenez une inspection de sécurité électrique GRATUITE avec votre première demande de devis.'
                )}
              </p>
              
              <div className="space-y-4 pt-4">
                <input
                  type="text"
                  placeholder={t('Your Name', 'Votre Nom')}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-red transition-colors"
                />
                <input
                  type="tel"
                  placeholder={t('Phone Number', 'Numéro de Téléphone')}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-red transition-colors"
                />
                <button className="w-full btn-primary text-lg">
                  {t('CLAIM FREE INSPECTION →', 'RÉCLAMER L\'INSPECTION GRATUITE →')}
                </button>
              </div>

              <p className="text-sm text-gray-500">
                {t('Or call us directly:', 'Ou appelez-nous directement :')}{' '}
                <a href="tel:+15145076847" className="text-white font-bold hover:text-red transition-colors">
                  (514) 507-6847
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
