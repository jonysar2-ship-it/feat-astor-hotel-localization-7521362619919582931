import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  onBook: () => void;
}

export const Header = ({ onBook }: HeaderProps) => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#' },
    { name: t('nav.rooms'), href: '#rooms' },
    { name: t('nav.services'), href: '#amenities' },
    { name: t('nav.spa'), href: '#spa' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ru' ? 'en' : 'ru';
    i18n.changeLanguage(newLang);
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-luxury-black/95 py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="text-2xl font-serif font-bold tracking-widest text-luxury-gold uppercase">
            Astor <span className="text-white">Hotel</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest hover:text-luxury-gold transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          
          <button 
            onClick={toggleLanguage}
            className="flex items-center space-x-1 text-sm uppercase tracking-widest text-luxury-gold hover:text-white transition-colors"
          >
            <Globe size={16} />
            <span>{i18n.language.toUpperCase()}</span>
          </button>
        </nav>

        <div className="hidden md:block">
          <button
            onClick={onBook}
            className="flex items-center space-x-2 border border-luxury-gold px-6 py-2 rounded-sm text-sm uppercase tracking-widest hover:bg-luxury-gold hover:text-black transition-all duration-300"
          >
            <Phone size={16} />
            <span>{t('nav.book')}</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-luxury-black border-t border-luxury-gold/20 py-6 px-6 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg uppercase tracking-widest hover:text-luxury-gold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          
          <button 
            onClick={() => {
              toggleLanguage();
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center space-x-2 text-lg uppercase tracking-widest text-luxury-gold"
          >
            <Globe size={20} />
            <span>Язык: {i18n.language.toUpperCase()}</span>
          </button>

          <button
            onClick={() => {
              onBook();
              setIsMobileMenuOpen(false);
            }}
            className="flex justify-center items-center space-x-2 bg-luxury-gold text-black py-3 rounded-sm font-bold uppercase tracking-widest"
          >
            <Phone size={18} />
            <span>{t('nav.book')}</span>
          </button>
        </div>
      )}
    </header>
  );
};
