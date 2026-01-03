
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GoldParticles from './components/GoldParticles';
import SocialIcon from './components/SocialIcon';
import LuxuryCard from './components/LuxuryCard';
import CallButton from './components/CallButton';
import { PROFILE } from './constants';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center z-50">
        <div className="relative">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 border-2 border-[#D4AF37] rounded-full flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 shimmer" />
            <span className="text-[#D4AF37] font-serif text-3xl font-bold">O</span>
          </motion.div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-t-2 border-[#D4AF37] rounded-full blur-sm"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative selection:bg-[#D4AF37] selection:text-black">
      <GoldParticles />

      {/* Hero Section */}
      <main className="relative z-10">
        {isMobile ? (
          // MOBILE LAYOUT
          <div className="flex flex-col">
            <section className="h-[70vh] relative overflow-hidden flex items-end">
              <img 
                src={PROFILE.imageUrl} 
                alt={PROFILE.name} 
                className="absolute inset-0 w-full h-full object-cover grayscale-[20%] brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <div className="relative p-8 w-full backdrop-blur-[2px]">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="font-serif text-5xl font-bold mb-2 leading-tight"
                >
                  <span className="gold-text">{PROFILE.name}</span>
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-[#D4AF37] text-sm uppercase tracking-[0.2em] font-medium"
                >
                  {PROFILE.role}
                </motion.p>
              </div>
            </section>

            <section className="px-8 py-12">
              <div className="flex justify-between items-center mb-12">
                {PROFILE.socials.map((social) => (
                  <SocialIcon key={social.name} name={social.name} url={social.url} iconName={social.icon} />
                ))}
              </div>

              <h2 className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-8">Premium Services</h2>
              <div className="flex overflow-x-auto pb-8 gap-4 snap-x no-scrollbar">
                {PROFILE.services.map((service, idx) => (
                  <div key={service.id} className="min-w-[80vw] snap-center">
                    <LuxuryCard 
                      title={service.title} 
                      description={service.description} 
                      iconName={service.icon} 
                      index={idx}
                    />
                  </div>
                ))}
              </div>
            </section>
            
            <div className="h-32" /> {/* Spacer for fixed button */}
            <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#0a0a0a] to-transparent z-40 flex justify-center">
              <CallButton phone={PROFILE.phone} isLarge className="w-full max-w-sm" />
            </div>
          </div>
        ) : (
          // DESKTOP LAYOUT
          <div className="max-w-7xl mx-auto px-6 pt-24 pb-32">
            <div className="flex flex-col items-center text-center mb-24">
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative mb-12"
              >
                <div className="w-64 h-64 rounded-full p-2 bg-gradient-to-r from-[#D4AF37] via-[#FCF6BA] to-[#B38728] shadow-[0_0_60px_rgba(212,175,55,0.4)] relative z-10 overflow-hidden">
                  <img 
                    src={PROFILE.imageUrl} 
                    alt={PROFILE.name} 
                    className="w-full h-full object-cover rounded-full grayscale-[10%]"
                  />
                </div>
                {/* Animated Ring 1 */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 border border-[#D4AF37]/20 rounded-full"
                />
                {/* Animated Ring 2 */}
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-8 border border-[#D4AF37]/10 rounded-full border-dashed"
                />
              </motion.div>

              <motion.h1 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-serif text-7xl font-bold mb-4 tracking-tight"
              >
                <span className="gold-text">{PROFILE.name}</span>
              </motion.h1>

              <motion.p 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-[#D4AF37]/80 text-xl tracking-[0.2em] font-light mb-12 max-w-2xl mx-auto uppercase italic"
              >
                {PROFILE.role}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex gap-8 mb-16"
              >
                {PROFILE.socials.map((social) => (
                  <SocialIcon key={social.name} name={social.name} url={social.url} iconName={social.icon} />
                ))}
              </motion.div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex flex-col items-center gap-6"
              >
                <p className="text-zinc-500 font-medium tracking-[0.5em] text-sm uppercase">Direct Line</p>
                <div className="flex items-center gap-8">
                  <span className="text-3xl font-serif text-white tracking-widest">{PROFILE.phone}</span>
                  <CallButton phone={PROFILE.phone} isLarge />
                </div>
              </motion.div>
            </div>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROFILE.services.map((service, idx) => (
                <LuxuryCard 
                  key={service.id} 
                  title={service.title} 
                  description={service.description} 
                  iconName={service.icon} 
                  index={idx}
                />
              ))}
            </section>
          </div>
        )}
      </main>

      {/* Footer Decoration */}
      <footer className="relative z-10 py-12 border-t border-[#D4AF37]/10 flex flex-col items-center">
        <div className="gold-text font-serif text-2xl font-bold mb-4 opacity-50 italic">Ogabek</div>
        <p className="text-zinc-600 text-xs uppercase tracking-[0.5em]">Defining Luxury in Every Detail © 2024</p>
      </footer>
    </div>
  );
};

export default App;
