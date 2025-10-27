export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  certifications: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface MembershipInquiry {
  name: string;
  email: string;
  phone: string;
  plan: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
}
