import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap, Shield, Star, Award, Check, Phone } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SectionHeading } from '@/src/components/SectionHeading';
import { cn } from '@/src/lib/utils';

export const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-[120px]">
      {/* Hero */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80" 
            alt="About Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="container relative z-10">
          <div className="flex items-center gap-2 text-gray-400 text-xs uppercase font-bold tracking-widest mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-red">About</span>
          </div>
          <SectionHeading 
            light
            label={t('Our Story', 'Notre Histoire')}
            title={t('ABOUT VOLTCOM ÉLECTRICITÉ', 'À PROPOS DE VOLTCOM ÉLECTRICITÉ')}
          />
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="container flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-3xl">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" 
                alt="Stéphane at work" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-red/10 mix-blend-overlay" />
            </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <p className="text-2xl font-bold text-black leading-tight">
              {t(
                "Voltcom Électricité was founded in Montréal with a simple mission: to provide honest, high-quality electrical work at competitive prices.",
                "Voltcom Électricité a été fondée à Montréal avec une mission simple : fournir un travail honnête et de qualité à des prix compétitifs."
              )}
            </p>
            <div className="text-gray-600 space-y-4 leading-relaxed">
              <p>
                {t(
                  "Led by Stéphane, a licensed electrician with decades of hands-on experience, our team has grown into one of Montréal's most trusted electrical contractors. We proudly serve residential homeowners and commercial businesses throughout Montréal and surrounding regions.",
                  "Dirigée par Stéphane, électricien licencié avec des décennies d'expérience, notre équipe est devenue l'un des entrepreneurs les plus fiables de Montréal."
                )}
              </p>
              <p>
                {t(
                  "We believe in transparent communication, safety-first workmanship, and building lasting relationships with every client. No job is too small or too complex for our dedicated team.",
                  "Nous croyons en une communication transparente, un travail axé sur la sécurité et la création de relations durables avec chaque client."
                )}
              </p>
            </div>
            <div className="flex items-center gap-8 pt-6">
              <div className="flex flex-col">
                <span className="text-red text-4xl font-extrabold font-heading">10+</span>
                <span className="text-black text-[10px] font-bold uppercase tracking-widest">{t('Years Exp.', 'Années Exp.')}</span>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="flex flex-col">
                <span className="text-red text-4xl font-extrabold font-heading">500+</span>
                <span className="text-black text-[10px] font-bold uppercase tracking-widest">{t('Projects', 'Projets')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="section-watermark">VALUES</div>
        <div className="container relative z-10">
          <SectionHeading 
            centered
            light
            title={t('OUR CORE VALUES', 'NOS VALEURS FONDAMENTALES')}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              { icon: <Zap />, title: t('Safety', 'Sécurité'), desc: t('Every job follows Québec electrical code without exception.', 'Chaque travail respecte le code électrique du Québec sans exception.') },
              { icon: <Shield />, title: t('Integrity', 'Intégrité'), desc: t('We say what we do and do what we say. Honest pricing always.', 'Nous disons ce que nous faisons et faisons ce que nous disons.') },
              { icon: <Star />, title: t('Excellence', 'Excellence'), desc: t('5-star quality on every project, no matter the size.', 'Qualité 5 étoiles sur chaque projet, peu importe la taille.') },
            ].map((item, i) => (
              <div key={i} className="glass-card text-center group hover:border-red transition-colors">
                <div className="text-red mb-6 flex justify-center group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-gray-light">
        <div className="container">
          <SectionHeading 
            centered
            title={t('MEET THE TEAM', 'RENCONTREZ L\'ÉQUIPE')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">
            {[
              { name: "Stéphane", role: t("Lead Electrician & Founder", "Électricien en chef et Fondateur"), bio: t("RBQ-licensed electrician with over 10 years of experience in residential and commercial electrical work across Montréal.", "Électricien licencié RBQ avec plus de 10 ans d'expérience à Montréal.") },
              { name: t("Our Certified Team", "Notre Équipe Certifiée"), role: t("Licensed Electricians", "Électriciens Licenciés"), bio: t("Every member of the Voltcom team is fully licensed, insured, and committed to delivering 5-star electrical work.", "Chaque membre de l'équipe Voltcom est licencié, assuré et engagé à livrer un travail 5 étoiles.") },
            ].map((member, i) => (
              <div key={i} className="bg-black p-10 rounded-2xl shadow-xl text-center group">
                <div className="w-24 h-24 bg-red/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red transition-colors">
                  <Zap className="w-10 h-10 text-red group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight">{member.name}</h3>
                <p className="text-red font-bold text-xs uppercase tracking-[0.2em] mb-6">{member.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="container">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[
              t('RBQ Licensed', 'Licencié RBQ'),
              t('Fully Insured', 'Entièrement Assuré'),
              t('CMEQ Member', 'Membre CMEQ'),
              t('4.9/5 Rated', 'Noté 4.9/5'),
              t('10+ Years Experience', '10+ Ans d\'Expérience'),
            ].map((cert, i) => (
              <div key={i} className="flex items-center gap-3">
                <Award className="w-5 h-5 text-red" />
                <span className="text-black font-bold uppercase tracking-widest text-xs">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-red py-24 relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight uppercase">
            {t('READY TO WORK WITH THE BEST?', 'PRÊT À TRAVAILLER AVEC LES MEILLEURS ?')}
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
