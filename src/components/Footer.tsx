import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail, Clock, Zap } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t-4 border-red pt-20">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
        {/* Col 1 - Brand */}
        <div className="space-y-6">
          <Logo />
          <p className="text-gray-400 text-sm leading-relaxed">
            {t(
              'Expert Électricien — Montréal, QC. Licensed and insured electrical contractor providing high-quality services for residential and commercial projects.',
              'Expert Électricien — Montréal, QC. Entrepreneur électricien licencié et assuré offrant des services de haute qualité pour les projets résidentiels et commerciaux.'
            )}
          </p>
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Zap key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-bold">4.9/5 — 47+ {t('Reviews', 'Avis')}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-red hover:border-red transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-red hover:border-red transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-red hover:border-red transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Col 2 - Quick Links */}
        <div>
          <h4 className="text-white font-heading font-bold uppercase tracking-widest mb-8">
            {t('Quick Links', 'Liens Rapides')}
          </h4>
          <ul className="space-y-4">
            {[
              { name: t('Home', 'Accueil'), path: '/' },
              { name: t('Services', 'Services'), path: '/services' },
              { name: t('Residential', 'Résidentiel'), path: '/residential' },
              { name: t('Commercial', 'Commercial'), path: '/commercial' },
              { name: t('Projects', 'Projets'), path: '/projects' },
              { name: t('About', 'À Propos'), path: '/about' },
              { name: t('Contact', 'Contact'), path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-gray-400 hover:text-red transition-colors text-sm">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 - Services */}
        <div>
          <h4 className="text-white font-heading font-bold uppercase tracking-widest mb-8">
            {t('Services', 'Services')}
          </h4>
          <ul className="space-y-4">
            {[
              t('Residential Wiring', 'Câblage Résidentiel'),
              t('Commercial Electrical', 'Électricité Commerciale'),
              t('Panel Upgrades', 'Mise à Niveau de Panneaux'),
              t('Lighting Installation', 'Installation d\'Éclairage'),
              t('EV Charging Stations', 'Bornes de Recharge VE'),
              t('Emergency Repairs', 'Réparations d\'Urgence'),
            ].map((service) => (
              <li key={service}>
                <Link to="/services" className="text-gray-400 hover:text-red transition-colors text-sm">
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 - Contact */}
        <div>
          <h4 className="text-white font-heading font-bold uppercase tracking-widest mb-8">
            {t('Contact Us', 'Contactez-nous')}
          </h4>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <MapPin className="w-5 h-5 text-red shrink-0" />
              <span className="text-gray-400 text-sm">6882 24e Ave, Montréal, QC H1T 3M9</span>
            </li>
            <li className="flex gap-4">
              <Phone className="w-5 h-5 text-red shrink-0" />
              <a href="tel:+15145076847" className="text-gray-400 hover:text-red transition-colors text-sm font-bold">
                (514) 507-6847
              </a>
            </li>
            <li className="flex gap-4">
              <Mail className="w-5 h-5 text-red shrink-0" />
              <a href="mailto:info@electricitevoltcom.com" className="text-gray-400 hover:text-red transition-colors text-sm">
                info@electricitevoltcom.com
              </a>
            </li>
            <li className="flex gap-4">
              <Clock className="w-5 h-5 text-red shrink-0" />
              <div className="text-gray-400 text-sm">
                <p>Mon–Fri: 7:00 AM – 5:00 PM</p>
                <p className="text-red font-bold">Emergency: 24/7</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-charcoal py-8 border-t border-white/5">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {currentYear} Voltcom Électricité. {t('All Rights Reserved.', 'Tous droits réservés.')} RBQ Licensed & Insured.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white transition-colors">{t('Privacy Policy', 'Politique de Confidentialité')}</Link>
            <Link to="#" className="hover:text-white transition-colors">{t('Terms of Service', 'Conditions d\'Utilisation')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
