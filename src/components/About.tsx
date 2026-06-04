import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 bg-luxury-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-luxury-gold uppercase tracking-widest text-sm mb-4 block font-sans">{t('about.tag')}</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 uppercase leading-tight">{t('about.title')}</h2>
            <p className="text-gray-400 mb-8 font-sans font-light leading-relaxed text-lg">
              {t('about.p1')}
            </p>
            <p className="text-gray-400 mb-12 font-sans font-light leading-relaxed text-lg">
              {t('about.p2')}
            </p>
            <div className="flex items-center space-x-12">
              <div>
                <span className="text-4xl font-serif text-luxury-gold font-bold block mb-2">{t('about.stat1_value')}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-sans">{t('about.stat1_label')}</span>
              </div>
              <div className="w-[1px] h-12 bg-luxury-gold/30" />
              <div>
                <span className="text-4xl font-serif text-luxury-gold font-bold block mb-2">{t('about.stat2_value')}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-sans">{t('about.stat2_label')}</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000" 
                alt="Luxury Hotel" 
                className="w-full h-80 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
              <img 
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1000" 
                alt="Spa" 
                className="w-full h-64 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="pt-12 space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000" 
                alt="Room" 
                className="w-full h-64 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
              <img 
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=1000" 
                alt="Interior" 
                className="w-full h-80 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
