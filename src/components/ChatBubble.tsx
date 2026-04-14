import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

export const ChatBubble: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-[160px] md:bottom-28 right-6 z-40">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-red text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform relative"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 bg-white text-red text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-red">
          1
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-full right-0 mb-6 w-[320px] bg-charcoal rounded-2xl shadow-3xl border border-white/10 overflow-hidden"
          >
            <div className="bg-red p-4 flex justify-between items-center">
              <div>
                <h4 className="text-white font-bold text-sm">Voltcom Électricité</h4>
                <p className="text-white/70 text-[10px] uppercase tracking-wider">{t('We reply fast!', 'Nous répondons vite !')}</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-4 max-h-[300px] overflow-y-auto">
              <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5">
                <p className="text-sm text-gray-300">
                  {t(
                    "Hey! Looking for a licensed electrician in Montréal? We're offering FREE estimates this week! 🔌",
                    "Hé ! Vous cherchez un électricien licencié à Montréal ? Nous offrons des devis GRATUITS cette semaine ! 🔌"
                  )}
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-white/5 bg-black/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t('Type your message...', 'Écrivez votre message...')}
                  className="flex-grow bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-red transition-colors"
                />
                <button className="bg-red text-white p-2 rounded-full hover:bg-red-dark transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
