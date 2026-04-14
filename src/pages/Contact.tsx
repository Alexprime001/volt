import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Home as HomeIcon, Building2, AlertTriangle, Battery, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { SectionHeading } from '@/src/components/SectionHeading';
import { cn } from '@/src/lib/utils';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '',
    details: '',
    date: '',
    propertyType: '',
    source: '',
    name: '',
    phone: '',
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const serviceOptions = [
    { id: 'residential', label: t('Residential Work', 'Travail Résidentiel'), icon: <HomeIcon /> },
    { id: 'commercial', label: t('Commercial Work', 'Travail Commercial'), icon: <Building2 /> },
    { id: 'emergency', label: t('Emergency Repair', 'Réparation d\'Urgence'), icon: <AlertTriangle /> },
    { id: 'ev', label: t('EV Charger Install', 'Installation Borne VE'), icon: <Battery /> },
  ];

  return (
    <div className="pt-[120px]">
      {/* Hero */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="section-watermark">CONTACT</div>
        <div className="container relative z-10">
          <SectionHeading 
            light
            label={t('Get In Touch', 'Contactez-nous')}
            title={t('REQUEST A FREE QUOTE', 'DEMANDEZ UN DEVIS GRATUIT')}
            subtitle={t(
              'Request a free estimate or reach us directly. We respond within 2 business hours.',
              'Demandez un devis gratuit ou contactez-nous directement. Nous répondons en moins de 2 heures.'
            )}
          />
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-white">
        <div className="container flex flex-col lg:flex-row gap-16">
          {/* Left - Info */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-black p-8 rounded-2xl space-y-8 shadow-2xl">
              <div className="flex gap-6">
                <div className="bg-red/20 p-3 rounded-xl h-fit">
                  <MapPin className="w-6 h-6 text-red" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">{t('Our Location', 'Notre Emplacement')}</h4>
                  <p className="text-gray-400 text-sm">6882 24e Ave, Montréal, QC H1T 3M9</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-red/20 p-3 rounded-xl h-fit">
                  <Phone className="w-6 h-6 text-red" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">{t('Phone Number', 'Téléphone')}</h4>
                  <a href="tel:+15145076847" className="text-white font-bold hover:text-red transition-colors">(514) 507-6847</a>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-red/20 p-3 rounded-xl h-fit">
                  <Mail className="w-6 h-6 text-red" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">{t('Email Address', 'Courriel')}</h4>
                  <a href="mailto:info@electricitevoltcom.com" className="text-white hover:text-red transition-colors">info@electricitevoltcom.com</a>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-red/20 p-3 rounded-xl h-fit">
                  <Clock className="w-6 h-6 text-red" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">{t('Business Hours', 'Heures d\'ouverture')}</h4>
                  <p className="text-gray-400 text-sm">Mon–Fri: 7:00 AM – 5:00 PM</p>
                  <p className="text-red font-bold text-sm mt-1 uppercase tracking-widest">Emergency: 24/7</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-light p-8 rounded-2xl border-l-4 border-red">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-black font-bold uppercase tracking-widest text-xs">{t('Live Availability', 'Disponibilité en Direct')}</span>
              </div>
              <p className="text-gray-600 text-sm font-medium">
                {t('⚡ Average response time: Under 2 hours', '⚡ Temps de réponse moyen : Moins de 2 heures')}
              </p>
              <p className="text-gray-600 text-sm font-medium mt-2">
                {t('📅 Next available slot: This week', '📅 Prochain créneau : Cette semaine')}
              </p>
            </div>
          </div>

          {/* Right - Form Wizard */}
          <div className="lg:w-2/3">
            <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-3xl relative overflow-hidden">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Check className="w-12 h-12" />
                  </div>
                  <h2 className="text-4xl font-heading font-extrabold text-black uppercase tracking-tight">
                    {t('Quote Request Sent! ✅', 'Demande de Devis Envoyée ! ✅')}
                  </h2>
                  <p className="text-gray-600 text-lg max-w-md mx-auto">
                    {t(
                      "Thank you! We've received your request and we'll contact you within 2 business hours to discuss your project.",
                      "Merci ! Nous avons reçu votre demande et nous vous contacterons dans les 2 heures ouvrables."
                    )}
                  </p>
                  <div className="pt-8">
                    <p className="text-gray-500 text-sm uppercase font-bold tracking-widest mb-4">{t('Or call us now:', 'Ou appelez-nous maintenant :')}</p>
                    <a href="tel:+15145076847" className="text-3xl font-heading font-extrabold text-red hover:text-black transition-colors">
                      (514) 507-6847
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Progress Bar */}
                  <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">
                      <span className="text-red font-heading font-extrabold text-2xl">0{step}</span>
                      <div className="h-1 w-24 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-red"
                          animate={{ width: `${(step / 3) * 100}%` }}
                        />
                      </div>
                      <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Step {step} of 3</span>
                    </div>
                  </div>

                  <AnimatePresence mode='wait'>
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                      >
                        <h3 className="text-2xl font-bold text-black uppercase tracking-tight">
                          {t('What type of service do you need?', 'De quel type de service avez-vous besoin ?')}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {serviceOptions.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setFormData({ ...formData, serviceType: opt.id })}
                              className={cn(
                                "flex items-center gap-4 p-6 rounded-2xl border-2 transition-all text-left group",
                                formData.serviceType === opt.id 
                                  ? "border-red bg-red/5 text-red" 
                                  : "border-gray-100 hover:border-red/30 text-gray-500"
                              )}
                            >
                              <div className={cn(
                                "p-3 rounded-xl transition-colors",
                                formData.serviceType === opt.id ? "bg-red text-white" : "bg-gray-100 text-gray-400 group-hover:bg-red/10 group-hover:text-red"
                              )}>
                                {opt.icon}
                              </div>
                              <span className="font-bold uppercase tracking-widest text-sm">{opt.label}</span>
                            </button>
                          ))}
                        </div>
                        <div className="pt-8">
                          <button
                            type="button"
                            disabled={!formData.serviceType}
                            onClick={handleNext}
                            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                          >
                            {t('NEXT →', 'SUIVANT →')}
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <h3 className="text-2xl font-bold text-black uppercase tracking-tight">
                          {t('Project Details', 'Détails du Projet')}
                        </h3>
                        <div className="space-y-4">
                          <textarea
                            placeholder={t('Describe your electrical needs...', 'Décrivez vos besoins électriques...')}
                            className="w-full bg-gray-light border border-gray-100 rounded-2xl p-6 min-h-[150px] focus:outline-none focus:border-red transition-colors"
                            value={formData.details}
                            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input
                              type="date"
                              className="w-full bg-gray-light border border-gray-100 rounded-2xl p-6 focus:outline-none focus:border-red transition-colors"
                              value={formData.date}
                              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                            <select
                              className="w-full bg-gray-light border border-gray-100 rounded-2xl p-6 focus:outline-none focus:border-red transition-colors"
                              value={formData.propertyType}
                              onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                            >
                              <option value="">{t('Property Type', 'Type de Propriété')}</option>
                              <option value="house">{t('House', 'Maison')}</option>
                              <option value="condo">{t('Condo', 'Condo')}</option>
                              <option value="office">{t('Office', 'Bureau')}</option>
                              <option value="retail">{t('Retail', 'Commerce')}</option>
                              <option value="warehouse">{t('Warehouse', 'Entrepôt')}</option>
                            </select>
                          </div>
                        </div>
                        <div className="flex gap-4 pt-8">
                          <button
                            type="button"
                            onClick={handleBack}
                            className="flex-1 border-2 border-gray-100 text-gray-400 font-bold py-4 rounded-sm hover:bg-gray-100 transition-all flex items-center justify-center gap-3"
                          >
                            <ArrowLeft className="w-5 h-5" />
                            {t('BACK', 'RETOUR')}
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            className="flex-[2] btn-primary flex items-center justify-center gap-3"
                          >
                            {t('NEXT →', 'SUIVANT →')}
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <h3 className="text-2xl font-bold text-black uppercase tracking-tight">
                          {t('Your Information', 'Vos Informations')}
                        </h3>
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder={t('Full Name *', 'Nom Complet *')}
                            required
                            className="w-full bg-gray-light border border-gray-100 rounded-2xl p-6 focus:outline-none focus:border-red transition-colors"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                          <input
                            type="tel"
                            placeholder={t('Phone Number *', 'Téléphone *')}
                            required
                            className="w-full bg-gray-light border border-gray-100 rounded-2xl p-6 focus:outline-none focus:border-red transition-colors"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                          <input
                            type="email"
                            placeholder={t('Email Address *', 'Courriel *')}
                            required
                            className="w-full bg-gray-light border border-gray-100 rounded-2xl p-6 focus:outline-none focus:border-red transition-colors"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                        <div className="flex gap-4 pt-8">
                          <button
                            type="button"
                            onClick={handleBack}
                            className="flex-1 border-2 border-gray-100 text-gray-400 font-bold py-4 rounded-sm hover:bg-gray-100 transition-all flex items-center justify-center gap-3"
                          >
                            <ArrowLeft className="w-5 h-5" />
                            {t('BACK', 'RETOUR')}
                          </button>
                          <button
                            type="submit"
                            className="flex-[2] btn-primary flex items-center justify-center gap-3 text-xl"
                          >
                            {t('GET MY FREE QUOTE →', 'OBTENIR MON DEVIS →')}
                          </button>
                        </div>
                        <p className="text-center text-gray-400 text-xs mt-4">
                          {t('🔒 100% private. No spam. We\'ll call you within 2 business hours.', '🔒 100% privé. Pas de spam. Nous vous appellerons dans les 2 heures.')}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[450px] w-full grayscale contrast-[1.1] brightness-[0.9]">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d2794.123456789!2d-73.58!3d45.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc91ea123456789%3A0x1234567890abcdef!2s6882%2024e%20Ave%2C%20Montr%C3%A9al%2C%20QC%20H1T%203M9!5e0!3m2!1sen!2sca!4v1234567890123!5m2!1sen!2sca" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* CTA Banner */}
      <section className="bg-red py-24 relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight uppercase">
            {t('HAVE AN EMERGENCY?', 'VOUS AVEZ UNE URGENCE ?')}
          </h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
            {t(
              'Call our 24/7 emergency line for immediate assistance across Greater Montréal.',
              'Appelez notre ligne d\'urgence 24/7 pour une assistance immédiate partout dans le Grand Montréal.'
            )}
          </p>
          <a href="tel:+15145076847" className="bg-white text-black font-bold px-12 py-5 rounded-sm hover:bg-black hover:text-white transition-all uppercase tracking-widest flex items-center justify-center gap-3 text-2xl max-w-md mx-auto">
            <Phone className="w-8 h-8" />
            (514) 507-6847
          </a>
        </div>
      </section>
    </div>
  );
};
