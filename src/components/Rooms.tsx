import React from 'react';
import { motion } from 'framer-motion';
import { Users, Maximize, Bed } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface RoomsProps {
  onBook: () => void;
}

export const Rooms = ({ onBook }: RoomsProps) => {
  const { t } = useTranslation();

  const rooms = [
    {
      title: t('rooms.room1.title'),
      description: t('rooms.room1.desc'),
      price: '$33',
      size: t('rooms.room1.size'),
      guests: t('rooms.room1.guests'),
      beds: t('rooms.room1.beds'),
      image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=1000',
    },
    {
      title: t('rooms.room2.title'),
      description: t('rooms.room2.desc'),
      price: '$45',
      size: t('rooms.room2.size'),
      guests: t('rooms.room2.guests'),
      beds: t('rooms.room2.beds'),
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000',
    },
    {
      title: t('rooms.room3.title'),
      description: t('rooms.room3.desc'),
      price: '$60',
      size: t('rooms.room3.size'),
      guests: t('rooms.room3.guests'),
      beds: t('rooms.room3.beds'),
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000',
    },
  ];

  return (
    <section id="rooms" className="py-24 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-luxury-gold uppercase tracking-widest text-sm mb-4 block">{t('rooms.tag')}</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white uppercase">{t('rooms.title')}</h2>
          <div className="w-24 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden mb-6">
                <img 
                  src={room.image} 
                  alt={room.title}
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 right-6 bg-luxury-black/80 text-luxury-gold px-4 py-2 border border-luxury-gold/30">
                  <span className="text-xl font-serif font-bold italic">{t('rooms.from')} {room.price}</span>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={onBook}
                    className="bg-luxury-gold text-black px-8 py-3 uppercase tracking-widest font-bold hover:bg-white transition-colors"
                  >
                    {t('nav.book')}
                  </button>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-luxury-gold transition-colors">
                {room.title}
              </h3>
              <p className="text-gray-400 mb-6 font-light leading-relaxed">
                {room.description}
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-500 border-t border-luxury-gold/20 pt-6">
                <div className="flex items-center space-x-2">
                  <Maximize size={16} className="text-luxury-gold" />
                  <span>{room.size}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users size={16} className="text-luxury-gold" />
                  <span>{room.guests}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bed size={16} className="text-luxury-gold" />
                  <span>{room.beds}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button 
            onClick={onBook}
            className="border border-luxury-gold text-luxury-gold px-12 py-4 uppercase tracking-widest font-bold hover:bg-luxury-gold hover:text-black transition-all duration-300"
          >
            {t('rooms.view_all')}
          </button>
        </div>
      </div>
    </section>
  );
};
