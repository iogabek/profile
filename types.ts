
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface ProfileData {
  name: string;
  role: string;
  phone: string;
  imageUrl: string;
  socials: SocialLink[];
  services: Service[];
}
