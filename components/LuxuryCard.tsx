
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, Mic, Crown, LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  Star,
  Trophy,
  Mic,
  Crown
};

interface LuxuryCardProps {
  title: string;
  description: string;
  iconName: string;
  index: number;
}

const LuxuryCard: React.FC<LuxuryCardProps> = ({ title, description, iconName, index }) => {
  const Icon = icons[iconName] || Star;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className="relative group p-8 bg-gradient-to-br from-zinc-900 to-black rounded-2xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-700 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity duration-500">
        <Icon className="w-24 h-24 text-[#D4AF37]" />
      </div>
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/20 transition-colors duration-500">
          <Icon className="w-6 h-6 text-[#D4AF37]" />
        </div>
        
        <h3 className="text-xl font-serif font-bold mb-4 text-[#ffffff] tracking-wide group-hover:gold-text transition-all duration-500">
          {title}
        </h3>
        
        <p className="text-zinc-400 text-sm leading-relaxed mb-6 group-hover:text-zinc-300 transition-colors duration-500">
          {description}
        </p>

        <div className="flex items-center text-[#D4AF37] text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          Discover Excellence
          <motion.span 
            animate={{ x: [0, 5, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="ml-2"
          >
            →
          </motion.span>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
};

export default LuxuryCard;
