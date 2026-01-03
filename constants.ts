
import { ProfileData } from './types';

export const PROFILE: ProfileData = {
  name: "Ogabek Isoqov",
  role: "Visionary Strategist & Personal Brand Mentor",
  phone: "+998 97 699 88 78",
  imageUrl: "https://i.ibb.co/1t6WJQsf/photo-2026-01-02-15-05-37.jpg",
  socials: [
    { name: "Instagram", url: "https://instagram.com/ogabek.live", icon: "Instagram" },
    { name: "Telegram", url: "https://t.me/iogabek", icon: "Send" },
    { name: "YouTube", url: "https://youtube.com/OGABEKlive", icon: "Youtube" },
    { name: "LinkedIn", url: "https://linkedin.com/in/ogabek-isoqov-a79056360/", icon: "Linkedin" },
    { name: "Facebook", url: "https://facebook.com/ogabekisoqov", icon: "Facebook" }
  ],
  services: [
    {
      id: "1",
      title: "Private Mentorship",
      description: "Direct one-on-one sessions focused on unlocking your ultimate potential through strategic psychological and business frameworks.",
      icon: "Star"
    },
    {
      id: "2",
      title: "Strategic Consulting",
      description: "High-impact business strategy designed for established founders who seek a second, visionary perspective on their empire.",
      icon: "Trophy"
    },
    {
      id: "3",
      title: "Public Speaking",
      description: "Captivating and emotional keynote delivery that transforms audiences and leaves a lasting legacy of inspiration.",
      icon: "Mic"
    },
    {
      id: "4",
      title: "Brand Elevation",
      description: "Crafting a $10M personal brand aesthetic and narrative that commands respect and establishes immediate authority.",
      icon: "Crown"
    }
  ]
};
