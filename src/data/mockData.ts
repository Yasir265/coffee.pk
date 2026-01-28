import { Product, Testimonial, BlogPost, Stat, NavItem, ServiceFeature } from './types';

import coffeeCappuccino from '@/assets/coffee-cappuccino.jpg';
import coffeeEspresso from '@/assets/coffee-espresso.jpg';
import coffeeAmericano from '@/assets/coffee-americano.jpg';
import coffeeLatte from '@/assets/coffee-latte.jpg';
import lemonade from '@/assets/lemonade.jpg';
import pancakes from '@/assets/pancakes.jpg';
import pineappleJuice from '@/assets/pineapple-juice.jpg';
import grilledBeef from '@/assets/grilled-beef.jpg';
import soda from '@/assets/soda.jpg';

import blogPizza from '@/assets/blog-pizza.jpg';
import blogBrewing from '@/assets/blog-brewing.jpg';
import blogCafe from '@/assets/blog-cafe.jpg';
import blogRoasting from '@/assets/blog-roasting.jpg';

import testimonial1 from '@/assets/testimonial-1.jpg';
import testimonial2 from '@/assets/testimonial-2.jpg';
import testimonial3 from '@/assets/testimonial-3.jpg';

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const serviceFeatures: ServiceFeature[] = [
  {
    id: 1,
    icon: 'coffee',
    title: 'Easy to Order',
    description: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.',
  },
  {
    id: 2,
    icon: 'truck',
    title: 'Fastest Delivery',
    description: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.',
  },
  {
    id: 3,
    icon: 'award',
    title: 'Quality Coffee',
    description: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.',
  },
];

export const stats: Stat[] = [
  { id: 1, value: 100, label: 'Coffee Branches', suffix: '+' },
  { id: 2, value: 85, label: 'Number of Awards', suffix: '+' },
  { id: 3, value: 10567, label: 'Happy Customers', suffix: '+' },
  { id: 4, value: 900, label: 'Staff', suffix: '+' },
];

export const bestSellers: Product[] = [
  {
    id: 1,
    name: 'Coffee Cappuccino',
    price: 5.90,
    description: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: coffeeCappuccino,
    category: 'coffee',
  },
  {
    id: 2,
    name: 'Coffee Espresso',
    price: 4.90,
    description: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: coffeeEspresso,
    category: 'coffee',
  },
  {
    id: 3,
    name: 'Iced Americano',
    price: 5.50,
    description: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: coffeeAmericano,
    category: 'coffee',
  },
  {
    id: 4,
    name: 'Latte Macchiato',
    price: 6.20,
    description: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: coffeeLatte,
    category: 'coffee',
  },
];

export const products: Product[] = [
  {
    id: 5,
    name: 'Grilled Beef',
    price: 12.90,
    description: 'A small river named Duden flows by their place and supplies.',
    image: grilledBeef,
    category: 'food',
  },
  {
    id: 6,
    name: 'Lemonade Juice',
    price: 2.90,
    description: 'A small river named Duden flows by their place and supplies.',
    image: lemonade,
    category: 'drinks',
  },
  {
    id: 7,
    name: 'Pineapple Juice',
    price: 2.90,
    description: 'A small river named Duden flows by their place and supplies.',
    image: pineappleJuice,
    category: 'drinks',
  },
  {
    id: 8,
    name: 'Soda Drinks',
    price: 2.50,
    description: 'A small river named Duden flows by their place and supplies.',
    image: soda,
    category: 'drinks',
  },
  {
    id: 9,
    name: 'Hot Cake Honey',
    price: 8.90,
    description: 'A small river named Duden flows by their place and supplies.',
    image: pancakes,
    category: 'food',
  },
  {
    id: 10,
    name: 'Coffee Cappuccino',
    price: 5.90,
    description: 'A small river named Duden flows by their place and supplies.',
    image: coffeeCappuccino,
    category: 'coffee',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of Semantics...',
    author: 'Louise Kelly',
    role: 'Illustrator Designer',
    image: testimonial1,
  },
  {
    id: 2,
    quote: 'Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life. One day however a small line of blind text by the name of Lorem Ipsum decided...',
    author: 'James Wilson',
    role: 'Marketing Director',
    image: testimonial2,
  },
  {
    id: 3,
    quote: "The Big Oxmox advised her not to do so, because there were thousands of bad Commas, wild Question Marks and devious Semikoli, but the Little Blind Text didn't listen...",
    author: 'Sarah Johnson',
    role: 'Creative Director',
    image: testimonial3,
  },
  {
    id: 4,
    quote: 'She packed her seven versalia, put her initial into the belt and made herself on the way. When she reached the first hills of the Italic Mountains, she had a last view back...',
    author: 'Michael Brown',
    role: 'Coffee Enthusiast',
    image: testimonial2,
  },
  {
    id: 5,
    quote: 'A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence...',
    author: 'Emily Davis',
    role: 'Food Blogger',
    image: testimonial3,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'The Delicious Pizza',
    excerpt: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: blogPizza,
    date: 'Jan 20, 2024',
    author: 'Admin',
  },
  {
    id: 2,
    title: 'The Art of Coffee Brewing',
    excerpt: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: blogBrewing,
    date: 'Jan 18, 2024',
    author: 'Admin',
  },
  {
    id: 3,
    title: 'Our Cozy Cafe Interior',
    excerpt: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: blogCafe,
    date: 'Jan 15, 2024',
    author: 'Admin',
  },
  {
    id: 4,
    title: 'Coffee Bean Roasting',
    excerpt: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    image: blogRoasting,
    date: 'Jan 12, 2024',
    author: 'Admin',
  },
];
