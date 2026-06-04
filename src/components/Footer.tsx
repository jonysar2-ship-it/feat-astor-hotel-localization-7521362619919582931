import React from 'react';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-luxury-dark py-20 border-t border-luxury-gold/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-serif font-bold tracking-widest text-luxury-gold uppercase mb-6">
              Astor <span className="text-white">Hotel</span>
            </div>
            <p className="text-gray-500 font-light leading-relaxed mb-6">
              {t('footer.desc')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-luxury-gold hover:text-white transition-colors uppercase tracking-widest text-xs font-bold">Instagram</a>
              <a href="#" className="text-luxury-gold hover:text-white transition-colors uppercase tracking-widest text-xs font-bold">Facebook</a>
            </div>
          </div>

          <div>
            <h4 className="text-luxury-gold uppercase tracking-widest text-sm font-bold mb-8">{t('footer.nav_title')}</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">{t('nav.home')}</a></li>
              <li><a href="#rooms" className="hover:text-luxury-gold transition-colors">{t('nav.rooms')}</a></li>
              <li><a href="#amenities" className="hover:text-luxury-gold transition-colors">{t('nav.spa')}</a></li>
              <li><a href="#contact" className="hover:text-luxury-gold transition-colors">{t('nav.services')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-gold uppercase tracking-widest text-sm font-bold mb-8">{t('footer.contact_title')}</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <span className="text-sm">{t('contact.address_value')}</span>
              </li>
              <li>+996 709 147 379</li>
              <li>info@astorhotel.kg</li>
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-gold uppercase tracking-widest text-sm font-bold mb-8">{t('footer.subscribe_title')}</h4>
            <p className="text-gray-500 text-sm mb-6">{t('footer.subscribe_desc')}</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder={t('footer.subscribe_placeholder')}
                className="bg-luxury-black border border-white/10 px-4 py-2 w-full focus:outline-none focus:border-luxury-gold text-white text-sm"
              />
              <button className="bg-luxury-gold text-black px-4 py-2 font-bold hover:bg-white transition-colors">
                {t('footer.subscribe_btn')}
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center text-gray-600 text-xs uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Astor Hotel & Spa. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
