import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface HeroProps {
  onBook: () => void;
}

export const Hero = ({ onBook }: HeroProps) => {
  const { t } = useTranslation();

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2070")',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-luxury-gold uppercase tracking-[0.5em] text-sm md:text-base mb-4 block font-sans">
            {t('hero.welcome')}
          </span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8">
            Astor Hotel & Spa
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-sans font-light leading-relaxed mb-12 italic">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <button 
              onClick={onBook}
              className="bg-luxury-gold text-black px-10 py-4 uppercase tracking-widest font-sans font-bold hover:bg-white transition-all duration-300 rounded-sm w-full md:w-auto text-center"
            >
              {t('nav.book')}
            </button>
            <a 
              href="#rooms" 
              className="border border-white text-white px-10 py-4 uppercase tracking-widest font-sans font-bold hover:bg-white hover:text-black transition-all duration-300 rounded-sm w-full md:w-auto text-center"
            >
              {t('hero.view_rooms')}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-20 bg-gradient-to-b from-luxury-gold to-transparent mx-auto" />
      </div>
    </section>
  );
};
