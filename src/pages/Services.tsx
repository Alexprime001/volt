import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap, Shield, Star, Check, ArrowRight, Phone, Lightbulb, Battery, AlertTriangle, Home as HomeIcon, Building2 } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SectionHeading } from '@/src/components/SectionHeading';
import { cn } from '@/src/lib/utils';

export const Services: React.FC = () => {
  const { t } = useLanguage();

  const serviceDetails = [
    {
      title: t('Residential Wiring', 'Câblage Résidentiel'),
      desc: t('Complete home wiring, new builds, renovations, and rewiring older homes to meet modern safety standards.', 'Câblage complet, nouvelles constructions, rénovations et recâblage de maisons anciennes selon les normes.'),
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      bullets: [
        t('New home wiring & rewiring', 'Câblage et recâblage de maison'),
        t('Circuit breaker installation', 'Installation de disjoncteurs'),
        t('Outlet & switch replacement', 'Remplacement de prises et interrupteurs'),
        t('Permit assistance', 'Assistance pour les permis'),
        t('Surge protection', 'Protection contre les surtensions')
      ],
      dark: true
    },
    {
      title: t('Commercial Electrical', 'Électricité Commerciale'),
      desc: t('Retail, restaurants, offices, and warehouses. We handle full electrical fit-outs and maintenance for businesses.', 'Commerce, restaurants, bureaux et entrepôts. Nous gérons les installations complètes et l\'entretien.'),
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
      bullets: [
        t('Retail & restaurant fit-outs', 'Aménagements commerces et restos'),
        t('Office power distribution', 'Distribution d\'énergie de bureau'),
        t('Warehouse lighting', 'Éclairage d\'entrepôt'),
        t('Data infrastructure', 'Infrastructure de données'),
        t('Shopping center experience', 'Expérience en centres commerciaux')
      ],
      dark: false
    },
    {
      title: t('Panel Upgrades', 'Mise à Niveau de Panneaux'),
      desc: t('Upgrade your 60A/100A panel to 200A to handle modern power demands and ensure home safety.', 'Passez de 60A/100A à 200A pour répondre aux besoins modernes et assurer la sécurité.'),
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80",
      bullets: [
        t('60A/100A to 200A upgrades', 'Passage de 60A/100A à 200A'),
        t('Dual meter installation', 'Installation de compteurs doubles'),
        t('ADU/multi-family properties', 'Propriétés multifamiliales'),
        t('Modern breaker panels', 'Panneaux de disjoncteurs modernes'),
        t('Safety inspections', 'Inspections de sécurité')
      ],
      dark: true
    },
    {
      title: t('Lighting Installation', 'Installation d\'Éclairage'),
      desc: t('From recessed LED lighting to architectural exterior fixtures, we enhance your space with professional lighting.', 'De l\'éclairage DEL encastré aux luminaires extérieurs, nous améliorons votre espace.'),
      image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80",
      bullets: [
        t('4" & 6" recessed lighting', 'Éclairage encastré 4" et 6"'),
        t('Gimbal spotlight fixtures', 'Projecteurs gimbal'),
        t('LED retrofits', 'Conversions DEL'),
        t('Architectural lighting', 'Éclairage architectural'),
        t('Exterior & landscape lighting', 'Éclairage extérieur et paysager')
      ],
      dark: false
    },
    {
      title: t('EV Charging Stations', 'Bornes de Recharge VE'),
      desc: t('Professional installation of 240V Level 2 chargers for all EV brands at your home or business.', 'Installation professionnelle de bornes Niveau 2 pour toutes les marques de VE.'),
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",
      bullets: [
        t('240V Level 2 chargers', 'Bornes Niveau 2 240V'),
        t('Garage & driveway installation', 'Installation garage et entrée'),
        t('Commercial parking facilities', 'Stationnements commerciaux'),
        t('All EV brands compatible', 'Compatible toutes marques VE'),
        t('Permit acquisition', 'Acquisition de permis')
      ],
      dark: true
    },
    {
      title: t('Emergency Repairs', 'Réparations d\'Urgence'),
      desc: t('24/7 electrical emergency response for power outages, faulty wiring, and hazardous electrical issues.', 'Réponse d\'urgence 24/7 pour pannes, câblage défectueux et problèmes dangereux.'),
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80",
      bullets: [
        t('24/7 availability', 'Disponibilité 24/7'),
        t('Power outage response', 'Réponse aux pannes de courant'),
        t('Tripped breakers', 'Disjoncteurs déclenchés'),
        t('Faulty wiring', 'Câblage défectueux'),
        t('Electrical hazard assessment', 'Évaluation des dangers électriques')
      ],
      dark: false
    }
  ];

  return (
    <div className="pt-[120px]">
      {/* Hero */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-red)_0%,_transparent_70%)]" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,_transparent,_transparent_20px,_rgba(255,255,255,0.05)_20px,_rgba(255,255,255,0.05)_40px)]" />
        </div>
        <div className="container relative z-10">
          <div className="flex items-center gap-2 text-gray-500 text-xs uppercase font-bold tracking-widest mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-red">Services</span>
          </div>
          <SectionHeading 
            light
            label={t('What We Do', 'Ce Que Nous Faisons')}
            title={t('OUR ELECTRICAL SERVICES', 'NOS SERVICES ÉLECTRIQUES')}
            subtitle={t(
              'Professional electrical work for homes and businesses across Greater Montréal. Licensed, insured, and code-compliant.',
              'Travaux électriques professionnels pour maisons et entreprises à travers le Grand Montréal. Licencié, assuré et conforme au code.'
            )}
          />
        </div>
      </section>

      {/* Service Blocks */}
      {serviceDetails.map((service, i) => (
        <section key={i} className={cn("py-24", service.dark ? "bg-black" : "bg-white")}>
          <div className="container">
            <div className={cn(
              "flex flex-col lg:flex-row items-center gap-16",
              i % 2 !== 0 ? "lg:flex-row-reverse" : ""
            )}>
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover aspect-video lg:aspect-square transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-red/10 mix-blend-overlay" />
                </div>
              </div>
              <div className="lg:w-1/2 w-full space-y-8">
                <SectionHeading 
                  light={service.dark}
                  label={service.title}
                  title={service.title}
                />
                <p className={cn(
                  "text-lg leading-relaxed",
                  service.dark ? "text-gray-400" : "text-gray-600"
                )}>
                  {service.desc}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.bullets.map((bullet, idx) => (
                    <li key={idx} className={cn(
                      "flex items-center gap-3 font-medium",
                      service.dark ? "text-white" : "text-black"
                    )}>
                      <div className="bg-red/20 p-1 rounded-full">
                        <Check className="w-4 h-4 text-red" />
                      </div>
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary inline-block">
                  {t('Request a Quote', 'Demander un devis')}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Banner */}
      <section className="bg-red py-24 relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight uppercase">
            {t('READY TO START YOUR PROJECT?', 'PRÊT À DÉMARRER VOTRE PROJET ?')}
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
