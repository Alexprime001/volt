import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Plus, Minus, Phone, Zap, Shield, Star, Award } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SectionHeading } from '@/src/components/SectionHeading';
import { cn } from '@/src/lib/utils';

export const Residential: React.FC = () => {
  const { t } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  const faqs = [
    {
      q: t("Do I need a permit for electrical work in Québec?", "Ai-je besoin d'un permis pour des travaux électriques au Québec ?"),
      a: t("Yes, most major electrical work in Québec requires a permit from the RBQ. We handle the permit acquisition process for you to ensure everything is legal and safe.", "Oui, la plupart des travaux électriques majeurs au Québec nécessitent un permis de la RBQ. Nous gérons le processus d'acquisition pour vous.")
    },
    {
      q: t("How long does a panel upgrade take?", "Combien de temps prend une mise à niveau de panneau ?"),
      a: t("A typical residential panel upgrade (e.g., 100A to 200A) usually takes 6 to 8 hours. We coordinate with Hydro-Québec to minimize downtime.", "Une mise à niveau typique prend généralement de 6 à 8 heures. Nous coordonnons avec Hydro-Québec pour minimiser le temps d'arrêt.")
    },
    {
      q: t("What's included in a free estimate?", "Qu'est-ce qui est inclus dans un devis gratuit ?"),
      a: t("Our free estimates include a site visit, a detailed breakdown of labor and materials, and a clear timeline for completion. No hidden fees, ever.", "Nos devis gratuits incluent une visite sur place, une ventilation détaillée de la main-d'œuvre et des matériaux, et un calendrier clair.")
    },
    {
      q: t("Are your electricians RBQ licensed?", "Vos électriciens sont-ils licenciés RBQ ?"),
      a: t("Absolutely. Voltcom Électricité is fully licensed (RBQ: 5714-3670-01) and insured for all residential and commercial work.", "Absolument. Voltcom Électricité est entièrement licencié (RBQ : 5714-3670-01) et assuré.")
    },
    {
      q: t("Do you offer emergency residential services?", "Offrez-vous des services résidentiels d'urgence ?"),
      a: t("Yes, we offer 24/7 emergency response for power outages, electrical hazards, and faulty wiring in homes across Montréal.", "Oui, nous offrons une réponse d'urgence 24/7 pour les pannes, les dangers et le câblage défectueux.")
    }
  ];

  return (
    <div className="pt-[120px]">
      {/* Hero */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80" 
            alt="Residential Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="container relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-xs uppercase font-bold tracking-widest mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-red">Residential</span>
          </div>
          <SectionHeading 
            light
            label={t('For Your Home', 'Pour Votre Maison')}
            title={t('RESIDENTIAL ELECTRICAL SERVICES', 'SERVICES ÉLECTRIQUES RÉSIDENTIELS')}
          />
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-2xl font-bold text-black leading-tight">
              {t(
                "Whether you're building a new home, renovating, or upgrading your existing electrical system, Voltcom delivers safe, code-compliant residential work.",
                "Que vous construisiez une nouvelle maison, rénoviez ou mettiez à niveau votre système existant, Voltcom livre un travail résidentiel sécuritaire."
              )}
            </p>
            <p className="text-gray-600 leading-relaxed">
              {t(
                "Our RBQ-licensed electricians bring over a decade of expertise to every home project in Montréal and surrounding areas. We understand that your home's electrical system is critical for safety and comfort, which is why we never cut corners.",
                "Nos électriciens licenciés RBQ apportent plus d'une décennie d'expertise à chaque projet résidentiel à Montréal. Nous comprenons que le système électrique de votre maison est essentiel."
              )}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              t('New home wiring', 'Câblage maison neuve'),
              t('Rewiring older homes', 'Recâblage maisons anciennes'),
              t('Circuit breaker installation', 'Installation disjoncteurs'),
              t('Outlet & switch replacement', 'Prises et interrupteurs'),
              t('Panel upgrades (60A → 200A)', 'Mise à niveau panneau'),
              t('Recessed & LED lighting', 'Éclairage encastré et DEL'),
              t('EV charger installation', 'Installation borne VE'),
              t('Smoke detector wiring', 'Câblage détecteur fumée'),
              t('Exhaust fan wiring', 'Câblage ventilateur'),
              t('Permit acquisition', 'Acquisition de permis'),
              t('Surge protection', 'Protection surtension'),
              t('Electrical inspections', 'Inspections électriques'),
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-black font-medium text-sm">
                <div className="bg-red/10 p-1 rounded-full">
                  <Check className="w-3 h-3 text-red" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="section-watermark">PROCESS</div>
        <div className="container relative z-10">
          <SectionHeading 
            centered
            light
            title={t('HOW IT WORKS', 'COMMENT ÇA MARCHE')}
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
            {[
              { step: 1, title: t('Contact Us', 'Contactez-nous'), desc: t('Call or fill out our online form.', 'Appelez ou remplissez le formulaire.') },
              { step: 2, title: t('Site Assessment', 'Évaluation'), desc: t('We visit your home for a free assessment.', 'Nous visitons votre maison gratuitement.') },
              { step: 3, title: t('Written Quote', 'Devis Écrit'), desc: t('Get a detailed, transparent estimate.', 'Obtenez un devis détaillé et transparent.') },
              { step: 4, title: t('Installation', 'Installation'), desc: t('Expert work completed on schedule.', 'Travail expert terminé selon l\'échéancier.') },
            ].map((item, i) => (
              <div key={i} className="glass-card text-center relative group">
                <div className="w-16 h-16 bg-red text-white font-heading text-3xl font-extrabold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 uppercase">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-red/30 z-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Slider */}
      <section className="py-24 bg-gray-light">
        <div className="container">
          <SectionHeading 
            centered
            title={t('PANEL UPGRADE RESULTS', 'RÉSULTATS DE MISE À NIVEAU')}
            subtitle={t('See the difference a professional panel upgrade makes for safety and organization.', 'Voyez la différence qu\'une mise à niveau professionnelle apporte.')}
          />
          <div className="max-w-4xl mx-auto relative rounded-2xl overflow-hidden shadow-3xl group">
            <div className="relative aspect-video">
              {/* Before Image */}
              <img 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" 
                alt="Before" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* After Image */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80" 
                  alt="After" 
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ width: `${100 / (sliderPos / 100)}%` }}
                />
              </div>
              {/* Slider Handle */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-red cursor-ew-resize flex items-center justify-center"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-10 h-10 bg-red rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                  <div className="flex gap-1">
                    <div className="w-0.5 h-4 bg-white" />
                    <div className="w-0.5 h-4 bg-white" />
                  </div>
                </div>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPos} 
                onChange={handleSliderChange}
                className="absolute inset-0 opacity-0 cursor-ew-resize z-20"
              />
              {/* Labels */}
              <div className="absolute top-6 left-6 bg-black/50 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">BEFORE</div>
              <div className="absolute top-6 right-6 bg-red text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">AFTER</div>
            </div>
            <div className="bg-black p-6 text-center">
              <p className="text-white font-bold uppercase tracking-widest">
                {t('Panel upgrade completed in Montréal — from 60A to 200A electrical service', 'Mise à niveau de panneau à Montréal — de 60A à 200A')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="container max-w-3xl">
          <SectionHeading 
            centered
            title={t('FREQUENTLY ASKED QUESTIONS', 'QUESTIONS FRÉQUEMMENT POSÉES')}
          />
          <div className="space-y-4 mt-12">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-black uppercase tracking-tight">{faq.q}</span>
                  {openFaq === i ? <Minus className="w-5 h-5 text-red" /> : <Plus className="w-5 h-5 text-red" />}
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100">
                    {faq.a}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
