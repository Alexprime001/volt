import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Zap, Shield, Star, Check, ArrowRight, Phone, 
  Lightbulb, Battery, AlertTriangle, Home as HomeIcon, 
  Building2, HardHat, Award, Clock, DollarSign, MapPin
} from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SectionHeading } from '@/src/components/SectionHeading';
import { cn } from '@/src/lib/utils';

import { Helmet } from 'react-helmet-async';

export const Home: React.FC = () => {
  const { t } = useLanguage();
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ElectricalContractor",
    "name": "Voltcom Électricité",
    "url": "https://www.electricitevoltcom.com",
    "logo": "https://www.electricitevoltcom.com/logo.png",
    "telephone": "+1-514-507-6847",
    "email": "info@electricitevoltcom.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "6882 24e Ave",
      "addressLocality": "Montréal",
      "addressRegion": "QC",
      "postalCode": "H1T 3M9",
      "addressCountry": "CA"
    },
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "07:00",
      "closes": "17:00"
    }],
    "areaServed": "Greater Montréal, QC",
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "47"
    }
  };

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 10, label: t('Years of Experience', 'Années d\'expérience'), suffix: '+' },
    { value: 500, label: t('Projects Completed', 'Projets complétés'), suffix: '+' },
    { value: 100, label: t('Licensed & Insured', 'Licencié et assuré'), suffix: '%' },
    { value: 24, label: t('Emergency Service', 'Service d\'urgence'), suffix: '/7' },
  ];

  const services = [
    {
      title: t('Residential Wiring', 'Câblage Résidentiel'),
      desc: t('Complete home wiring, new builds, renovations, rewiring.', 'Câblage complet, nouvelles constructions, rénovations, recâblage.'),
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      icon: <HomeIcon className="w-6 h-6" />
    },
    {
      title: t('Commercial Electrical', 'Électricité Commerciale'),
      desc: t('Retail, restaurants, offices, warehouses, full electrical fit-outs.', 'Commerce, restaurants, bureaux, entrepôts, installations complètes.'),
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
      icon: <Building2 className="w-6 h-6" />
    },
    {
      title: t('Panel Upgrades', 'Mise à Niveau de Panneaux'),
      desc: t('Upgrade 60A/100A panels, dual meters, modern power demands.', 'Mise à niveau 60A/100A, compteurs doubles, demandes modernes.'),
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: t('Lighting Installation', 'Installation d\'Éclairage'),
      desc: t('Recessed, gimbal, LED retrofit, architectural & exterior lighting.', 'Encastré, gimbal, conversion DEL, éclairage architectural.'),
      image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&q=80",
      icon: <Lightbulb className="w-6 h-6" />
    },
    {
      title: t('EV Charging Stations', 'Bornes de Recharge VE'),
      desc: t('240V Level 2 charger installation for homes and businesses.', 'Installation de bornes Niveau 2 pour maisons et entreprises.'),
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80",
      icon: <Battery className="w-6 h-6" />
    },
    {
      title: t('Emergency Repairs', 'Réparations d\'Urgence'),
      desc: t('24/7 response. Power outages, faulty wiring, electrical hazards.', 'Réponse 24/7. Pannes, câblage défectueux, dangers électriques.'),
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600&q=80",
      icon: <AlertTriangle className="w-6 h-6" />
    }
  ];

  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Voltcom Électricité | Licensed Electrician Montréal | Residential & Commercial</title>
        <meta name="description" content="Voltcom Électricité — licensed & insured electrical contractor in Montréal, QC. Residential wiring, commercial electrical, panel upgrades, EV chargers, emergency repairs. Free estimates. Call (514) 507-6847." />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>
      {/* SECTION 1 — HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-[120px] noise-overlay overflow-hidden">
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1920&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-linear-to-br from-black via-black/80 to-black/60" />
        </motion.div>

        <div className="container relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-red text-white text-[11px] font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-sm mb-8"
          >
            {t('MONTRÉAL\'S #1 ELECTRICAL CONTRACTOR', 'LE CONTRACTEUR ÉLECTRIQUE #1 DE MONTRÉAL')}
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[0.9] mb-8">
            {t('EXPERT ELECTRICAL SOLUTIONS FOR HOMES & BUSINESSES', 'SOLUTIONS ÉLECTRIQUES EXPERTES POUR MAISONS ET ENTREPRISES').split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.2em] animate-slide-up" style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}>
                {word}
              </span>
            ))}
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t(
              'Licensed, insured & RBQ-certified electrical contractor serving Montréal and surrounding areas. Residential wiring, commercial fit-outs, panel upgrades, EV chargers & more.',
              'Entrepreneur électricien licencié, assuré et certifié RBQ desservant Montréal et les environs. Câblage résidentiel, aménagements commerciaux, mises à niveau de panneaux, bornes VE et plus.'
            )}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/contact" className="btn-primary w-full sm:w-auto text-lg">
              {t('GET A FREE QUOTE', 'OBTENIR UN DEVIS GRATUIT')}
            </Link>
            <Link to="/services" className="w-full sm:w-auto border-2 border-white text-white font-bold px-9 py-4 rounded-sm hover:bg-white hover:text-black transition-all uppercase tracking-wider text-lg">
              {t('VIEW OUR SERVICES →', 'VOIR NOS SERVICES →')}
            </Link>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-white text-2xl font-bold">
              <Phone className="w-6 h-6 text-red" />
              <a href="tel:+15145076847" className="hover:text-red transition-colors">(514) 507-6847</a>
            </div>
            <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">
              {t('Available Mon–Fri 7AM–5PM | Emergency 24/7', 'Disponible Lun–Ven 7h–17h | Urgence 24/7')}
            </p>
            <div className="flex items-center gap-2 mt-4">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-white text-sm font-bold">
                {t('Rated 4.9/5 by 47+ Montréal clients', 'Noté 4.9/5 par plus de 47 clients à Montréal')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — TRUST BADGES STRIP */}
      <div className="bg-white py-6 border-y border-red/20 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="container flex justify-between items-center gap-12 min-w-max">
          {[
            { icon: <Shield />, label: t('RBQ Licensed', 'Licencié RBQ'), sub: 'RBQ: 5714-3670-01' },
            { icon: <Award />, label: t('Fully Insured', 'Entièrement Assuré'), sub: t('Residential & Commercial', 'Résidentiel et Commercial') },
            { icon: <Star />, label: t('5-Star Rated', 'Noté 5 Étoiles'), sub: t('Top-Rated Service', 'Service de premier ordre') },
            { icon: <DollarSign />, label: t('Free Estimates', 'Devis Gratuits'), sub: t('No-Obligation Quotes', 'Sans engagement') },
            { icon: <Zap />, label: t('Same-Day Service', 'Service le Jour Même'), sub: t('Emergency Response', 'Réponse d\'urgence') },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="text-red">{item.icon}</div>
              <div>
                <p className="text-black font-bold text-sm uppercase tracking-tight">{item.label}</p>
                <p className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3 — STATS STRIP */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="section-watermark">VOLTCOM</div>
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card text-center group hover:border-red transition-colors">
              <div className="text-red font-heading text-6xl md:text-7xl font-extrabold mb-2">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-white font-bold uppercase tracking-widest text-sm mb-1">{stat.label}</p>
              <div className="w-8 h-1 bg-red/30 mx-auto group-hover:w-16 group-hover:bg-red transition-all" />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4 — SERVICES OVERVIEW */}
      <section className="bg-white py-24">
        <div className="container">
          <SectionHeading 
            centered
            label={t('Our Electrical Services', 'Nos Services Électriques')}
            title={t('SAFE, CODE-COMPLIANT SOLUTIONS', 'SOLUTIONS SÉCURITAIRES ET CONFORMES')}
            subtitle={t(
              'From residential wiring to large commercial installations — we handle every project with professional precision and care.',
              'Du câblage résidentiel aux grandes installations commerciales — nous traitons chaque projet avec précision et soin professionnels.'
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className="reveal group bg-white rounded-xl overflow-hidden shadow-xl border-t-4 border-transparent hover:border-red transition-all duration-500 hover:-translate-y-2">
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-red text-white p-3 rounded-lg shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-black mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                  <Link to="/services" className="inline-flex items-center gap-2 text-red font-bold uppercase tracking-widest text-xs group/link">
                    {t('Learn More', 'En savoir plus')}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — ABOUT SNIPPET */}
      <section className="flex flex-col lg:flex-row min-h-[600px]">
        <div className="lg:w-1/2 relative h-[400px] lg:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" 
            alt="About Voltcom" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-red/10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent lg:hidden" />
        </div>
        <div className="lg:w-1/2 bg-black p-12 md:p-24 flex flex-col justify-center">
          <SectionHeading 
            light
            label={t('Who We Are', 'Qui Nous Sommes')}
            title={t('MONTRÉAL\'S PREMIER ELECTRICAL EXPERTS', 'LES PREMIERS EXPERTS ÉLECTRIQUES DE MONTRÉAL')}
          />
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            {t(
              'Voltcom Électricité is a licensed and insured electrical contractor based in Montréal, QC. With over a decade of hands-on experience, we proudly serve residential homeowners and commercial businesses throughout Montréal and surrounding regions.',
              'Voltcom Électricité est un entrepreneur électricien licencié et assuré basé à Montréal, QC. Avec plus d\'une décennie d\'expérience pratique, nous servons fièrement les propriétaires résidentiels et les entreprises commerciales à travers Montréal et les régions environnantes.'
            )}
          </p>
          <ul className="space-y-4 mb-12">
            {[
              t('Licensed by the Régie du bâtiment du Québec (RBQ)', 'Licencié par la Régie du bâtiment du Québec (RBQ)'),
              t('Fully insured — residential & commercial', 'Entièrement assuré — résidentiel et commercial'),
              t('Free written estimates on all projects', 'Devis écrits gratuits sur tous les projets'),
              t('Transparent pricing — no hidden fees', 'Prix transparents — pas de frais cachés'),
              t('Prompt, courteous, professional service', 'Service rapide, courtois et professionnel'),
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-white font-medium">
                <div className="bg-red/20 p-1 rounded-full">
                  <Check className="w-4 h-4 text-red" />
                </div>
                {item}
              </li>
            ))}
          </ul>
          <Link to="/about" className="btn-primary self-start">
            {t('ABOUT US →', 'À PROPOS DE NOUS →')}
          </Link>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE US (Bento Grid) */}
      <section className="bg-gray-light py-24">
        <div className="container">
          <SectionHeading 
            centered
            title={t('WHY TRUST VOLTCOM', 'POURQUOI FAIRE CONFIANCE À VOLTCOM')}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[600px]">
            <div className="md:col-span-1 md:row-span-2 relative rounded-xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Safety"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                <span className="bg-red text-white text-[10px] font-bold px-3 py-1 rounded-full w-fit mb-4">#1 PRIORITY</span>
                <h3 className="text-2xl font-bold text-white mb-2">{t('Safety First, Every Time', 'La sécurité d\'abord, toujours')}</h3>
                <p className="text-gray-300 text-sm">{t('All work meets or exceeds Québec\'s electrical code. We never cut corners.', 'Tous les travaux respectent ou dépassent le code électrique du Québec.')}</p>
              </div>
            </div>

            <div className="bg-black p-8 rounded-xl flex flex-col justify-center border border-white/5 hover:border-red transition-colors">
              <Zap className="w-10 h-10 text-red mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">{t('RBQ Licensed', 'Licencié RBQ')}</h3>
              <p className="text-gray-400 text-sm">{t('Fully certified and compliant with all provincial regulations.', 'Entièrement certifié et conforme à toutes les réglementations provinciales.')}</p>
            </div>

            <div className="bg-black p-8 rounded-xl flex flex-col justify-center border border-white/5 hover:border-red transition-colors">
              <Star className="w-10 h-10 text-red mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">{t('Clear Communication', 'Communication Claire')}</h3>
              <p className="text-gray-400 text-sm">{t('No jargon, just honest advice and transparent updates.', 'Pas de jargon, juste des conseils honnêtes et des mises à jour transparentes.')}</p>
            </div>

            <div className="bg-red p-8 rounded-xl flex flex-col justify-center md:col-span-1">
              <DollarSign className="w-10 h-10 text-white mb-6" />
              <h3 className="text-3xl font-heading font-extrabold text-white mb-2 uppercase">{t('Competitive Pricing', 'Prix Compétitifs')}</h3>
              <p className="text-white/80 text-sm font-medium">{t('Premium service without the premium price tag.', 'Un service de qualité sans le prix exorbitant.')}</p>
            </div>

            <div className="bg-white p-8 rounded-xl flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-8 text-[120px] font-heading font-extrabold text-black/5 group-hover:text-red/5 transition-colors">17</div>
              <h3 className="text-xl font-bold text-black mb-2 relative z-10">{t('Years of Experience', 'Années d\'expérience')}</h3>
              <p className="text-gray-500 text-sm relative z-10">{t('A decade of excellence serving the Montréal community.', 'Une décennie d\'excellence au service de la communauté montréalaise.')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — GUARANTEE */}
      <section className="bg-black py-24 border-t-4 border-red">
        <div className="container max-w-4xl text-center">
          <SectionHeading 
            centered
            light
            title={t('THE VOLTCOM GUARANTEE', 'LA GARANTIE VOLTCOM')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {[
              { icon: "🔒", text: t('No job complete until you\'re 100% satisfied', 'Travail non terminé tant que vous n\'êtes pas satisfait à 100%') },
              { icon: "📋", text: t('Written quotes — no surprise invoices ever', 'Devis écrits — jamais de factures surprises') },
              { icon: "⏱️", text: t('On-time arrival or we call you first', 'Arrivée à l\'heure ou nous vous appelons d\'abord') },
              { icon: "🛡️", text: t('All work fully warranted & code-compliant', 'Tous les travaux sont garantis et conformes au code') },
            ].map((item, i) => (
              <div key={i} className="glass-card flex items-center gap-4 text-left p-6">
                <span className="text-3xl">{item.icon}</span>
                <p className="text-white font-bold text-sm leading-tight">{item.text}</p>
              </div>
            ))}
          </div>
          <Link to="/contact" className="btn-primary mt-12 inline-block">
            {t('REQUEST YOUR FREE QUOTE →', 'DEMANDEZ VOTRE DEVIS GRATUIT →')}
          </Link>
        </div>
      </section>

      {/* SECTION 8 — PROJECTS SHOWCASE */}
      <section className="bg-charcoal py-24 overflow-hidden">
        <div className="container">
          <SectionHeading 
            light
            title={t('RECENT PROJECTS', 'PROJETS RÉCENTS')}
          />
          
          <div className="flex gap-6 overflow-x-auto pb-12 scrollbar-hide snap-x snap-mandatory">
            {[
              { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", title: "Commercial Office Fit-Out", loc: "Montréal, QC", cat: "Commercial" },
              { img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80", title: "Industrial Panel Upgrade", loc: "Laval, QC", cat: "Panel" },
              { img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80", title: "Retail Lighting Installation", loc: "Westmount, QC", cat: "Lighting" },
              { img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", title: "Residential Rewiring", loc: "Verdun, QC", cat: "Residential" },
              { img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80", title: "EV Charger Installation", loc: "Outremont, QC", cat: "EV Charger" },
            ].map((proj, i) => (
              <div key={i} className="snap-start shrink-0 w-[360px] h-[460px] rounded-xl overflow-hidden relative group">
                <img src={proj.img} alt={proj.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                  <span className="bg-red text-white text-[10px] font-bold px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-widest">{proj.cat}</span>
                  <h3 className="text-2xl font-bold text-white mb-1">{proj.title}</h3>
                  <p className="text-gray-400 text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red" />
                    {proj.loc}
                  </p>
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Link to="/projects" className="bg-white text-black font-bold px-6 py-3 rounded-sm uppercase tracking-widest text-xs">
                    {t('View Project →', 'Voir le projet →')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/projects" className="inline-block border-2 border-red text-red font-bold px-9 py-4 rounded-sm hover:bg-red hover:text-white transition-all uppercase tracking-widest">
              {t('SEE ALL PROJECTS →', 'VOIR TOUS LES PROJETS →')}
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9 — TESTIMONIALS */}
      <section className="bg-white py-24">
        <div className="container">
          <SectionHeading 
            centered
            title={t('WHAT OUR CLIENTS SAY', 'CE QUE NOS CLIENTS DISENT')}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Marie-Claire B.",
                loc: "Montréal",
                text: t(
                  "Stéphane was thorough, knowledgeable and identified serious electrical problems I didn't know I had. He fixed them and explained everything clearly. Personable, professional and truly excellent. Bravo!",
                  "Stéphane était minutieux, compétent et a identifié de graves problèmes électriques que je ne connaissais pas. Il les a réparés et a tout expliqué clairement. Personnalisé, professionnel et vraiment excellent. Bravo !"
                )
              },
              {
                name: "Jean-François L.",
                loc: "Montréal",
                text: t(
                  "Prompt, courteous and very professional. No hidden charges and the work was completed quickly and correctly. Very reasonable pricing. Will absolutely hire Voltcom again.",
                  "Rapide, courtois et très professionnel. Aucun frais caché et le travail a été complété rapidement et correctement. Prix très raisonnables. J'embaucherai absolument Voltcom à nouveau."
                )
              },
              {
                name: "Sophie T.",
                loc: "Laval",
                text: t(
                  "Fixed our commercial panel on short notice. Very competitive pricing and the team respected our business operations throughout. Highly recommended for any business owner.",
                  "A réparé notre panneau commercial à court préavis. Prix très compétitifs et l'équipe a respecté nos opérations commerciales tout au long. Hautement recommandé pour tout propriétaire d'entreprise."
                )
              }
            ].map((test, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-xl border-l-4 border-red relative overflow-hidden group">
                <div className="absolute -top-4 -right-4 text-8xl font-heading text-red opacity-[0.05] group-hover:opacity-10 transition-opacity">"</div>
                <div className="flex text-yellow-500 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-black italic mb-8 leading-relaxed relative z-10">"{test.text}"</p>
                <div>
                  <p className="text-red font-bold text-sm uppercase tracking-widest">{test.name}</p>
                  <p className="text-gray-500 text-xs uppercase font-bold tracking-tighter">{test.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — PRICING TRANSPARENCY */}
      <section className="bg-gray-light py-24">
        <div className="container">
          <SectionHeading 
            centered
            title={t('TRANSPARENT PRICING', 'PRIX TRANSPARENTS')}
            subtitle={t(
              'We believe in honest, upfront pricing. Here\'s a general guide to our starting rates.',
              'Nous croyons en des prix honnêtes et initiaux. Voici un guide général de nos tarifs de départ.'
            )}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🔌", label: t('Small Repairs', 'Petites Réparations'), price: "$150" },
              { icon: "💡", label: t('Lighting Install', 'Install. Éclairage'), price: "$250" },
              { icon: "⚡", label: t('Panel Upgrade', 'Mise à Niveau'), price: "$1,200" },
              { icon: "🏢", label: t('Commercial', 'Commercial'), price: t('Custom', 'Sur Mesure') },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl text-center shadow-lg hover:border-red border border-transparent transition-all">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h4 className="text-black font-bold uppercase tracking-widest text-sm mb-2">{item.label}</h4>
                <p className="text-red text-3xl font-extrabold font-heading mb-4">{t('From', 'Dès')} {item.price}</p>
                <Link to="/contact" className="text-xs font-bold text-gray-400 hover:text-red transition-colors uppercase tracking-widest">
                  {t('Get Exact Quote', 'Obtenir un prix exact')}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs mt-12 italic">
            {t('* Prices are estimates and vary by scope, materials, and location.', '* Les prix sont des estimations et varient selon l\'ampleur, les matériaux et l\'emplacement.')}
          </p>
        </div>
      </section>

      {/* SECTION 12 — CTA BANNER */}
      <section className="bg-red py-24 relative overflow-hidden">
        <div className="section-watermark !text-white !opacity-[0.05]">GET IN TOUCH</div>
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            {t('READY TO START YOUR ELECTRICAL PROJECT?', 'PRÊT À DÉMARRER VOTRE PROJET ÉLECTRIQUE ?')}
          </h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
            {t(
              'Call us today or request a free estimate online. We respond within 2 business hours.',
              'Appelez-nous aujourd\'hui ou demandez un devis gratuit en ligne. Nous répondons en moins de 2 heures.'
            )}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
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

      {/* SECTION 13 — SERVICE AREAS */}
      <section className="bg-black py-24">
        <div className="container text-center">
          <SectionHeading 
            centered
            light
            label={t('Areas We Serve', 'Régions Desservies')}
            title={t('SERVING GREATER MONTRÉAL', 'DESSERVANT LE GRAND MONTRÉAL')}
          />
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {[
              "Montréal", "Laval", "Longueuil", "Brossard", "Verdun", "Outremont", 
              "Côte-Saint-Luc", "Westmount", "Saint-Laurent", "Pierrefonds", 
              "Kirkland", "Dollard-des-Ormeaux", "Lachine", "LaSalle", "Anjou"
            ].map((city, i) => (
              <span key={i} className="bg-charcoal text-white border border-white/10 px-6 py-3 rounded-full text-sm font-bold hover:bg-red hover:border-red transition-all cursor-default">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
