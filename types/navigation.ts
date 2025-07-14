// types/navigation.ts
import type { LucideProps } from 'lucide-react';

export type NavLink = {
  label: string;
  href: string;
  description: string;
  icon: React.ComponentType<LucideProps>; // We'll use lucide-react icons
  isBeta?: boolean;  
};

// An optional column for special links like "What's New"
export type ExtraLinkColumn = {
  title: string;
  links: {
    iconUrl?: string;
    title: string;
    description: string;
    href: string;
  }[];
};

export type NavCategory = {
  title: string;
  pageLink?: { title: string; href: string } // see more link
  // Main links for the category
  links: NavLink[];
  // Optional second column of links for desktop view
  extraLinks?: ExtraLinkColumn; 
};