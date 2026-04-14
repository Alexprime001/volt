import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SectionHeading } from '@/src/components/SectionHeading';
import { cn } from '@/src/lib/utils';

export const Projects: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const projects = [
    { category: 'commercial', image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", title: t("Commercial Office Wiring", "Câblage de Bureau"), location: "Montréal, QC" },
    { category: 'residential', image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", title: t("Full Home Rewiring", "Recâblage Complet"), location: "Verdun, QC" },
    { category: 'panel', image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80", title: t("200A Panel Upgrade", "Mise à Niveau 200A"), location: "Laval, QC" },
    { category: 'lighting', image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&q=80", title: t("Architectural LED Lighting", "Éclairage DEL"), location: "Westmount, QC" },
    { category: 'commercial', image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80", title: t("Restaurant Electrical Fit-Out", "Aménagement Restaurant"), location: "Outremont, QC" },
    { category: 'residential', image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80", title: t("EV Charger Installation", "Installation Borne VE"), location: "Côte-Saint-Luc, QC" },
    { category: 'commercial', image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600&q=80", title: t("Warehouse Power Distribution", "Distribution Entrepôt"), location: "Longueuil, QC" },
    { category: 'lighting', image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", title: t("Recessed Lighting Install", "Éclairage Encastré"), location: "Brossard, QC" },
    { category: 'panel', image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80", title: t("Emergency Panel Repair", "Réparation d'Urgence"), location: "LaSalle, QC" },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const filters = [
    { id: 'all', label: t('All', 'Tous') },
    { id: 'residential', label: t('Residential', 'Résidentiel') },
    { id: 'commercial', label: t('Commercial', 'Commercial') },
    { id: 'lighting', label: t('Lighting', 'Éclairage') },
    { id: 'panel', label: t('Panel Upgrades', 'Panneaux') },
  ];

  return (
    <div className="pt-[120px]">
      {/* Hero */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="section-watermark">PORTFOLIO</div>
        <div className="container relative z-10">
          <SectionHeading 
            light
            label={t('Our Work', 'Notre Travail')}
            title={t('OUR COMPLETED PROJECTS', 'NOS PROJETS COMPLÉTÉS')}
            subtitle={t(
              'A selection of our residential and commercial electrical work across Greater Montréal.',
              'Une sélection de nos travaux électriques résidentiels et commerciaux à travers le Grand Montréal.'
            )}
          />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white py-12 border-b border-gray-100 sticky top-20 z-30 shadow-sm">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all",
                  filter === f.id 
                    ? "bg-red text-white shadow-lg shadow-red/20" 
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-24 bg-white min-h-[600px]">
        <div className="container">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((proj, i) => (
                <motion.div
                  key={proj.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-2xl overflow-hidden shadow-xl aspect-[4/5]"
                >
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                    <span className="bg-red text-white text-[10px] font-bold px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-widest">
                      {proj.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight">{proj.title}</h3>
                    <p className="text-gray-400 text-sm flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-red" />
                      {proj.location}
                    </p>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white text-black font-bold px-8 py-3 rounded-sm uppercase tracking-widest text-xs">
                      {t('View Details →', 'Voir les détails →')}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-red py-24 relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight uppercase">
            {t('WANT TO SEE YOUR PROJECT HERE?', 'VOULEZ-VOUS VOIR VOTRE PROJET ICI ?')}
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
