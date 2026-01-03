
import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

interface CallButtonProps {
  phone: string;
  className?: string;
  isLarge?: boolean;
}

const CallButton: React.FC<CallButtonProps> = ({ phone, className = "", isLarge = false }) => {
  return (
    <motion.a
      href={`tel:${phone.replace(/\s+/g, '')}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-bold uppercase tracking-widest transition-all duration-500 group shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] ${isLarge ? 'px-12 py-6 text-lg' : 'px-8 py-4 text-sm'} ${className}`}
      style={{
        background: 'linear-gradient(135deg, #D4AF37 0%, #FCF6BA 50%, #B38728 100%)'
      }}
    >
      <div className="absolute inset-0 shimmer opacity-30 pointer-events-none" />
      <Phone className={`${isLarge ? 'w-6 h-6' : 'w-5 h-5'} text-black animate-pulse`} />
      <span className="text-black relative z-10">Connect Now</span>
      
      {/* Ripple/Outer Glow Animation */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-white/40 rounded-full blur-xl pointer-events-none"
      />
    </motion.a>
  );
};

export default CallButton;
