import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Phone, Building2, ShoppingCart, Utensils, Factory, Store, Hospital, Zap, Shield, Star } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SectionHeading } from '@/src/components/SectionHeading';
import { cn } from '@/src/lib/utils';

export const Commercial: React.FC = () => {
  const { t } = useLanguage();

  const sectors = [
    { icon: <ShoppingCart className="w-8 h-8" />, title: t('Retail & Boutiques', 'Commerce et Boutiques') },
    { icon: <Utensils className="w-8 h-8" />, title: t('Restaurants & Cafés', 'Restaurants et Cafés') },
    { icon: <Building2 className="w-8 h-8" />, title: t('Office Buildings', 'Bureaux') },
    { icon: <Factory className="w-8 h-8" />, title: t('Warehouses & Industrial', 'Entrepôts et Industriel') },
    { icon: <Store className="w-8 h-8" />, title: t('Shopping Centres', 'Centres Commerciaux') },
    { icon: <Hospital className="w-8 h-8" />, title: t('Healthcare Facilities', 'Établissements de Santé') },
  ];

  return (
    <div className="pt-[120px]">
      {/* Hero */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80" 
            alt="Commercial Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="container relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-xs uppercase font-bold tracking-widest mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-red">Commercial</span>
          </div>
          <SectionHeading 
            light
            label={t('For Your Business', 'Pour Votre Entreprise')}
            title={t('COMMERCIAL ELECTRICAL CONTRACTOR', 'CONTRACTEUR ÉLECTRIQUE COMMERCIAL')}
          />
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-black">
        <div className="container flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <SectionHeading 
              light
              title={t('POWERING MONTRÉAL BUSINESSES', 'ALIMENTER LES ENTREPRISES DE MONTRÉAL')}
            />
            <p className="text-gray-400 text-lg leading-relaxed">
              {t(
                "Voltcom Électricité has completed commercial electrical projects for shopping centres, restaurants, offices, and warehouses across Montréal. Our Project Manager ensures clear communication with general contractors and business owners from start to finish.",
                "Voltcom Électricité a réalisé des projets commerciaux pour des centres commerciaux, restaurants, bureaux et entrepôts à Montréal. Notre gestionnaire de projet assure une communication claire."
              )}
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              {t(
                "We understand that in business, time is money. That's why we prioritize efficiency and adhere strictly to project timelines to ensure your business operations are never disrupted.",
                "Nous comprenons qu'en affaires, le temps c'est de l'argent. C'est pourquoi nous priorisons l'efficacité et respectons strictement les échéanciers."
              )}
            </p>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex flex-col">
                <span className="text-red text-4xl font-extrabold font-heading">100%</span>
                <span className="text-white text-xs font-bold uppercase tracking-widest">{t('Code Compliant', 'Conforme au Code')}</span>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-red text-4xl font-extrabold font-heading">24/7</span>
                <span className="text-white text-xs font-bold uppercase tracking-widest">{t('Support', 'Soutien')}</span>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-3xl">
              <img 
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80" 
                alt="Commercial Work" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-red/10 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-24 bg-white">
        <div className="container">
          <SectionHeading 
            centered
            title={t('SECTORS WE SERVE', 'SECTEURS QUE NOUS DESSERVONS')}
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-16">
            {sectors.map((sector, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-gray-light text-red rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-red group-hover:text-white transition-all duration-300 shadow-lg">
                  {sector.icon}
                </div>
                <h3 className="text-sm font-bold text-black uppercase tracking-widest">{sector.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Services Checklist */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="section-watermark">SERVICES</div>
        <div className="container relative z-10">
          <SectionHeading 
            light
            title={t('KEY COMMERCIAL SERVICES', 'SERVICES COMMERCIAUX CLÉS')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6 mt-12">
            {[
              t('Power distribution systems', 'Systèmes de distribution d\'énergie'),
              t('3-phase electrical installation', 'Installation électrique triphasée'),
              t('Commercial lighting design', 'Conception d\'éclairage commercial'),
              t('Emergency lighting & exit signs', 'Éclairage d\'urgence et sorties'),
              t('Data & network wiring', 'Câblage de données et réseau'),
              t('Security & fire alarm rough-in', 'Pré-câblage alarme et sécurité'),
              t('Electrical panel installation', 'Installation de panneaux électriques'),
              t('Generator connections', 'Connexions de génératrices'),
              t('Permit acquisition', 'Acquisition de permis'),
              t('Tenant improvement wiring', 'Câblage d\'amélioration locative'),
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 text-white font-bold uppercase tracking-widest text-sm">
                <div className="bg-red/20 p-1.5 rounded-full">
                  <Check className="w-4 h-4 text-red" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-24 bg-gray-light">
        <div className="container">
          <div className="relative rounded-3xl overflow-hidden shadow-3xl min-h-[500px] flex items-center">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80" 
              alt="Featured Commercial Project" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/80" />
            <div className="relative z-10 p-12 md:p-24 max-w-3xl">
              <span className="bg-red text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em] mb-6 inline-block">
                {t('FEATURED PROJECT', 'PROJET VEDETTE')}
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 uppercase leading-tight">
                {t('MONTRÉAL SHOPPING CENTRE ELECTRICAL FIT-OUT', 'AMÉNAGEMENT ÉLECTRIQUE DE CENTRE COMMERCIAL')}
              </h2>
              <p className="text-gray-300 text-lg mb-10">
                {t(
                  "Complete electrical installation for a major Montréal-area shopping centre. Delivered on schedule, on budget, with zero disruption to neighboring tenants.",
                  "Installation électrique complète pour un centre commercial majeur. Livré selon l'échéancier et le budget, sans interruption."
                )}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                <div>
                  <p className="text-red text-2xl font-extrabold font-heading">12,000</p>
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest">SQ FT WIRED</p>
                </div>
                <div>
                  <p className="text-red text-2xl font-extrabold font-heading">3-PHASE</p>
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest">POWER SYSTEM</p>
                </div>
                <div>
                  <p className="text-red text-2xl font-extrabold font-heading">6 WEEKS</p>
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest">COMPLETION</p>
                </div>
                <div>
                  <p className="text-red text-2xl font-extrabold font-heading">0</p>
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest">SAFETY INCIDENTS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Commercial Clients Choose Voltcom */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap />, title: t('Speed', 'Vitesse'), desc: t('We understand business timelines. We don\'t delay your opening.', 'Nous comprenons les délais d\'affaires. Nous ne retardons pas votre ouverture.') },
              { icon: <Shield />, title: t('Safety', 'Sécurité'), desc: t('Full compliance with all Québec commercial electrical codes.', 'Conformité totale avec tous les codes électriques commerciaux du Québec.') },
              { icon: <Star />, title: t('Communication', 'Communication'), desc: t('Your Project Manager is reachable throughout the job.', 'Votre gestionnaire de projet est joignable tout au long du travail.') },
            ].map((item, i) => (
              <div key={i} className="p-10 bg-gray-light rounded-2xl border-b-4 border-transparent hover:border-red transition-all group">
                <div className="text-red mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold text-black mb-4 uppercase tracking-widest">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-red py-24 relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight uppercase">
            {t('READY TO POWER YOUR BUSINESS?', 'PRÊT À ALIMENTER VOTRE ENTREPRISE ?')}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <a href="tel:+15145076847" className="bg-white text-black font-bold px-12 py-5 rounded-sm hover:bg-black hover:text-white transition-all uppercase tracking-widest flex items-center gap-3 text-lg">
              <Phone className="w-6 h-6" />
              (514) 507-6847
            </a>
            <Link to="/contact" className="bg-black text-white font-bold px-12 py-5 rounded-sm hover:bg-white hover:text-black transition-all uppercase tracking-widest text-lg">
              {t('REQUEST FREE QUOTE', 'DEVIS GRATUIT')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
