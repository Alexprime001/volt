import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Star } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { Logo } from './Logo';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showEmergency, setShowEmergency] = useState(() => {
    return sessionStorage.getItem('emergency_dismissed') !== 'true';
  });
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dismissEmergency = () => {
    setShowEmergency(false);
    sessionStorage.setItem('emergency_dismissed', 'true');
  };

  const navLinks = [
    { name: t('Home', 'Accueil'), path: '/' },
    { name: t('Services', 'Services'), path: '/services' },
    { name: t('Residential', 'Résidentiel'), path: '/residential' },
    { name: t('Commercial', 'Commercial'), path: '/commercial' },
    { name: t('Projects', 'Projets'), path: '/projects' },
    { name: t('About', 'À Propos'), path: '/about' },
    { name: t('Contact', 'Contact'), path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Emergency Bar */}
      <AnimatePresence>
        {showEmergency && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 40 }}
            exit={{ height: 0 }}
            className="bg-red text-white overflow-hidden flex items-center justify-center relative px-4"
          >
            <div className="flex items-center gap-4 text-xs md:text-sm font-bold">
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ⚡
              </motion.span>
              <span className="hidden md:inline">
                {t('24/7 Emergency Electrical Service Available — Call Now:', 'Service d\'urgence électrique 24/7 disponible — Appelez maintenant :')}
              </span>
              <span className="md:hidden">
                {t('Emergency? Call', 'Urgence ? Appelez')}
              </span>
              <a href="tel:+15145076847" className="bg-white text-red px-3 py-1 rounded-full text-[10px] uppercase tracking-wider hover:bg-black hover:text-white transition-colors">
                (514) 507-6847
              </a>
            </div>
            <button onClick={dismissEmergency} className="absolute right-4 hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header */}
      <nav className={cn(
        "h-20 transition-all duration-300 flex items-center",
        isScrolled ? "bg-black shadow-2xl" : "bg-black/80 backdrop-blur-md"
      )}>
        <div className="container flex items-center justify-between">
          <Link to="/" className="flex-shrink-0">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[13px] font-heading font-semibold uppercase tracking-widest transition-colors hover:text-red",
                  location.pathname === link.path ? "text-red border-b-2 border-red" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 text-[11px] font-bold">
              <button
                onClick={() => setLanguage('fr')}
                className={cn("transition-colors", language === 'fr' ? "text-red" : "text-white hover:text-red")}
              >
                FR
              </button>
              <span className="text-white/30">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={cn("transition-colors", language === 'en' ? "text-red" : "text-white hover:text-red")}
              >
                EN
              </button>
            </div>

            <div className="flex items-center gap-1 text-xs">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="font-bold">4.9/5</span>
            </div>

            <Link
              to="/contact"
              className="bg-red text-white text-[12px] font-bold px-6 py-3 rounded-sm hover:bg-red-dark transition-colors uppercase tracking-wider"
            >
              {t('Get Free Quote', 'Obtenir un devis')}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-black border-t border-white/10 shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "text-xl font-heading font-bold uppercase tracking-widest py-3 border-b border-white/5",
                    location.pathname === link.path ? "text-red" : "text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-4 text-sm font-bold">
                  <button
                    onClick={() => { setLanguage('fr'); setIsMenuOpen(false); }}
                    className={cn(language === 'fr' ? "text-red" : "text-white")}
                  >
                    FRANÇAIS
                  </button>
                  <button
                    onClick={() => { setLanguage('en'); setIsMenuOpen(false); }}
                    className={cn(language === 'en' ? "text-red" : "text-white")}
                  >
                    ENGLISH
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-bold">4.9/5</span>
                </div>
              </div>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="bg-red text-white text-center font-bold py-4 rounded-sm mt-4 uppercase tracking-widest"
              >
                {t('Get Free Quote', 'Obtenir un devis')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
