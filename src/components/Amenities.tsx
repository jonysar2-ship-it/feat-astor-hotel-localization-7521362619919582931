import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Wifi, Car, Utensils, Waves, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Amenities = () => {
  const { t } = useTranslation();

  const amenities = [
    { icon: <Wifi size={32} />, title: t('amenities.wifi.title'), desc: t('amenities.wifi.desc') },
    { icon: <Waves size={32} />, title: t('amenities.spa.title'), desc: t('amenities.spa.desc') },
    { icon: <Utensils size={32} />, title: t('amenities.breakfast.title'), desc: t('amenities.breakfast.desc') },
    { icon: <Car size={32} />, title: t('amenities.parking.title'), desc: t('amenities.parking.desc') },
    { icon: <Shield size={32} />, title: t('amenities.security.title'), desc: t('amenities.security.desc') },
    { icon: <Coffee size={32} />, title: t('amenities.bar.title'), desc: t('amenities.bar.desc') },
  ];

  return (
    <section id="amenities" className="py-24 bg-luxury-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-luxury-gold uppercase tracking-widest text-sm mb-4 block">{t('amenities.tag')}</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">{t('amenities.title')}</h2>
            <p className="text-gray-400 mb-12 font-light leading-relaxed text-lg">
              {t('amenities.desc')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {amenities.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="text-luxury-gold">{item.icon}</div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 border border-luxury-gold/30 p-4">
              <img 
                src="https://images.unsplash.com/photo-1544161515-4ae6ce6ca8b8?auto=format&fit=crop&q=80&w=1000" 
                alt="Spa" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-r border-b border-luxury-gold/50 -z-0" />
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-luxury-gold/10 -z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
