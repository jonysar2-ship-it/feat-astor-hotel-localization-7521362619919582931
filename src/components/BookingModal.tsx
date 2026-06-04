import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Phone, Mail, Hotel } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  const { t } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-luxury-black border border-luxury-gold/30 w-full max-w-2xl p-8 md:p-12 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-luxury-gold transition-colors"
            >
              <X size={24} />
            </button>

            {!isSubmitted ? (
              <>
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-serif font-bold text-white uppercase mb-2">
                    {t('nav.book')}
                  </h2>
                  <div className="w-16 h-[1px] bg-luxury-gold mx-auto" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold" size={18} />
                      <input
                        required
                        type="text"
                        placeholder="Имя / Name"
                        className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold" size={18} />
                      <input
                        required
                        type="tel"
                        placeholder="Телефон / Phone"
                        className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold" size={18} />
                    <input
                      required
                      type="email"
                      placeholder="Email"
                      className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold" size={18} />
                      <input
                        required
                        type="date"
                        className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold transition-colors appearance-none"
                      />
                    </div>
                    <div className="relative">
                      <Hotel className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold" size={18} />
                      <select
                        required
                        className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-white focus:outline-none focus:border-luxury-gold transition-colors appearance-none"
                      >
                        <option value="" className="bg-luxury-black">{t('booking.select_room')}</option>
                        <option value="standard" className="bg-luxury-black">{t('rooms.room1.title')}</option>
                        <option value="deluxe" className="bg-luxury-black">{t('rooms.room2.title')}</option>
                        <option value="superior" className="bg-luxury-black">{t('rooms.room3.title')}</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-luxury-gold text-black py-5 uppercase tracking-[0.2em] font-bold hover:bg-white transition-all duration-300 mt-4"
                  >
                    {t('booking.submit')}
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12 }}
                  >
                    <Hotel className="text-luxury-gold" size={40} />
                  </motion.div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-4 uppercase">{t('booking.success_title')}</h3>
                <p className="text-gray-400 font-light max-w-sm mx-auto">
                  {t('booking.success_message')}
                </p>
              </motion.div>
            )}
            
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r border-b border-luxury-gold/20 pointer-events-none" />
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-luxury-gold/5 pointer-events-none" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
