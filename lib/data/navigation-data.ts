// lib/navigation-data.ts
import type { NavCategory } from '@/types/navigation';
import {
  Fingerprint, ShieldCheck, CreditCard, Banknote, Landmark, User,
  Building, Briefcase, Handshake, Code, BookOpen, MessageSquare, Rss
} from 'lucide-react';

export const NAV_CATEGORIES: NavCategory[] = [
  {
    title: 'Products',
    links: [
      { label: 'Authentication', href: '#', description: 'Verify financial account credentials', icon: ShieldCheck },
      { label: 'Identity', href: '#', description: 'Verify customer identity', icon: Fingerprint },
      { label: 'Income', href: '#', description: 'Verify income and employment data', icon: Banknote },
      { label: 'Transactions', href: '#', description: 'Get comprehensive transaction data', icon: CreditCard },
      { label: 'Balance', href: '#', description: 'Get account balance information', icon: Landmark },
      { label: 'Payments', href: '#', description: 'Collect bank payments efficiently', icon: CreditCard, isBeta: true },
    ],
  },
  {
    title: 'Use Cases',
    links: [
      { label: 'Lending', href: '#', description: 'Make smarter credit decisions', icon: Handshake },
      { label: 'Digital Banking', href: '#', description: 'Build a better banking experience', icon: Building },
      { label: 'Personal Finance', href: '#', description: 'Help customers manage their finances', icon: User },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Documentation', href: '#', description: 'Guides to integrate Okra products', icon: BookOpen },
      { label: 'API Reference', href: '#', description: 'Complete reference for the Okra API', icon: Code },
    ],
    extraLinks: {
      title: "What's New",
      links: [
        { title: 'Blog', description: 'The latest news from Okra', href: '#' },
        { title: 'Changelog', description: 'Updates to our API and products', href: '#' },
      ]
    }
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#', description: 'Our mission, story, and team', icon: Building },
      { label: 'Careers', href: '#', description: 'Join our team to build the future', icon: Briefcase },
      { label: 'Contact Us', href: '#', description: 'Get in touch with our team', icon: MessageSquare },
      { label: 'Blog', href: '#', description: 'The latest news and insights', icon: Rss },
    ]
  },
];
