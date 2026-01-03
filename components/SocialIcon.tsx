
import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Send, Youtube, Linkedin, Facebook, LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  Instagram,
  Send,
  Youtube,
  Linkedin,
  Facebook
};

interface SocialIconProps {
  name: string;
  url: string;
  iconName: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ name, url, iconName }) => {
  const Icon = icons[iconName] || Instagram;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ 
        y: -10,
        scale: 1.15,
        transition: { type: "spring", stiffness: 400, damping: 10 }
      }}
      whileTap={{ scale: 0.9 }}
      className="relative group p-4 bg-zinc-900/50 rounded-full border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] backdrop-blur-sm"
      title={name}
    >
      <Icon className="w-6 h-6 text-[#D4AF37] group-hover:text-[#FCF6BA] transition-colors duration-300" />
      <motion.div 
        className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-0 group-hover:opacity-10 transition-opacity duration-300"
      />
    </motion.a>
  );
};

export default SocialIcon;
