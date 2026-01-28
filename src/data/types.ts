export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'coffee' | 'food' | 'drinks';
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
}

export interface Stat {
  id: number;
  value: number;
  label: string;
  suffix?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceFeature {
  id: number;
  icon: string;
  title: string;
  description: string;
}
