import React, { useState, useEffect } from 'react';
import { X, Zap } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

const notifications = [
  { name: "Jean-François", location: "Laval", action: { en: "requested a free quote", fr: "a demandé un devis gratuit" }, time: { en: "2 min ago", fr: "il y a 2 min" } },
  { name: "Marie-Claire", location: "Montréal", action: { en: "booked a panel upgrade", fr: "a réservé une mise à niveau" }, time: { en: "12 min ago", fr: "il y a 12 min" } },
  { name: "A business", location: "Westmount", action: { en: "scheduled a commercial inspection", fr: "a planifié une inspection" }, time: { en: "1 hr ago", fr: "il y a 1 h" } },
  { name: "Sophie T.", location: "Brossard", action: { en: "called for emergency repair", fr: "a appelé pour une urgence" }, time: { en: "34 min ago", fr: "il y a 34 min" } },
  { name: "Robert M.", location: "Longueuil", action: { en: "got a free estimate", fr: "a obtenu un devis gratuit" }, time: { en: "3 hrs ago", fr: "il y a 3 h" } },
];

export const FomoNotification: React.FC = () => {
  const { language } = useLanguage();
  const [currentNotif, setCurrentNotif] = useState<number | null>(null);

  useEffect(() => {
    const showNext = () => {
      setCurrentNotif(prev => (prev === null ? 0 : (prev + 1) % notifications.length));
      setTimeout(() => setCurrentNotif(null), 5000);
    };

    const initialTimeout = setTimeout(showNext, 8000);
    const interval = setInterval(showNext, 50000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {currentNotif !== null && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-24 left-6 z-40 bg-charcoal border-l-4 border-red p-4 rounded-lg shadow-2xl flex items-center gap-4 min-w-[280px]"
        >
          <div className="bg-red/10 p-2 rounded-full">
            <Zap className="w-5 h-5 text-red" />
          </div>
          <div className="flex-grow">
            <p className="text-sm font-bold text-white">
              {notifications[currentNotif].name} <span className="font-normal text-gray-400">from {notifications[currentNotif].location}</span>
            </p>
            <p className="text-xs text-gray-300">{notifications[currentNotif].action[language]}</p>
            <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold">{notifications[currentNotif].time[language]}</p>
          </div>
          <button onClick={() => setCurrentNotif(null)} className="text-gray-500 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
