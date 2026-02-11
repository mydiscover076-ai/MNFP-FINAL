
import React from 'react';
import { 
  Home, 
  ShoppingBag, 
  MessageCircle, 
  User, 
  Search, 
  Bell, 
  Play,
  TrendingUp,
  BarChart3,
  Globe,
  Zap
} from 'lucide-react';
import { Product, Tab } from './types';

export const NAV_ITEMS = [
  { id: Tab.HOME, label: 'Home', icon: Home },
  { id: Tab.SHOP, label: 'Shop', icon: ShoppingBag },
  { id: Tab.CHAT, label: 'Advisor', icon: MessageCircle },
  { id: Tab.PROFILE, label: 'Profile', icon: User },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Business Strategy 2026",
    description: "The ultimate guide to scaling in the digital age.",
    price: 199,
    category: "Masterclass",
    image: "https://picsum.photos/seed/biz1/400/400"
  },
  {
    id: 2,
    name: "MNFP Elite Membership",
    description: "Unlock exclusive networking events and tools.",
    price: 499,
    category: "Access",
    image: "https://picsum.photos/seed/biz2/400/400"
  },
  {
    id: 3,
    name: "AI Growth Engine",
    description: "Automate your sales funnel with custom AI.",
    price: 299,
    category: "Software",
    image: "https://picsum.photos/seed/biz3/400/400"
  },
  {
    id: 4,
    name: "Market Insights Report",
    description: "Deep dive into South East Asian trends.",
    price: 99,
    category: "Data",
    image: "https://picsum.photos/seed/biz4/400/400"
  }
];

export const MOCK_CHART_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 700 },
  { name: 'Jun', value: 900 },
];
