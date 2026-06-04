import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-24 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-luxury-gold uppercase tracking-widest text-sm mb-4 block">{t('contact.tag')}</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-12 uppercase">{t('contact.title')}</h2>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="bg-luxury-gold/10 p-4 text-luxury-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-luxury-gold uppercase tracking-widest text-sm mb-2">{t('contact.address_label')}</h4>
                  <p className="text-white text-lg">{t('contact.address_value')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-luxury-gold/10 p-4 text-luxury-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-luxury-gold uppercase tracking-widest text-sm mb-2">{t('contact.phone_label')}</h4>
                  <p className="text-white text-lg">+996 709 147 379</p>
                  <p className="text-white text-lg">+996 555 123 456</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-luxury-gold/10 p-4 text-luxury-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-luxury-gold uppercase tracking-widest text-sm mb-2">{t('contact.email_label')}</h4>
                  <p className="text-white text-lg">info@astorhotel.kg</p>
                  <p className="text-white text-lg">booking@astorhotel.kg</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-luxury-gold/10 p-4 text-luxury-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-luxury-gold uppercase tracking-widest text-sm mb-2">{t('contact.hours_label')}</h4>
                  <p className="text-white text-lg">{t('contact.hours_reception')}</p>
                  <p className="text-white text-lg">{t('contact.hours_spa')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] lg:h-full min-h-[400px] bg-gray-900 overflow-hidden"
          >
            {/* Placeholder for Map with an artistic overlay */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center grayscale opacity-30" />
            <div className="absolute inset-0 bg-luxury-black/40" />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <h3 className="text-3xl font-serif text-white mb-4">{t('contact.map_title')}</h3>
              <p className="text-gray-300 max-w-sm mb-8 italic">
                {t('contact.map_desc')}
              </p>
              <a 
                href="https://maps.google.com/?q=Astor+Hotel+Bishkek" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-black px-8 py-3 uppercase tracking-widest text-sm font-bold flex items-center space-x-2 hover:bg-luxury-gold transition-colors"
              >
                <span>{t('contact.open_map')}</span>
                <ExternalLink size={16} />
              </a>
            </div>
            
            {/* Map Pin Illustration */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-12 h-12 bg-luxury-gold rounded-full animate-ping absolute inset-0" />
                <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center relative z-10 border-4 border-luxury-black">
                  <MapPin size={24} className="text-black" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
