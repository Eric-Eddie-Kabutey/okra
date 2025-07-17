// types/navigation.ts

export type NavLink = {
  label: string;
  href: string;
  description: string;
  icon: string; // We'll use lucide-react icons
  isBeta?: boolean;  
  isExternalLink?: boolean;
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

export type FeaturedGroup = {
  title: string;
  items: FeaturedItem[];
};

export type NavCategory = {
  title: string;
  href: string;
  pageLink?: { title: string; href: string } // see more link
  // Main links for the category
  links: NavLink[];
  // Optional second column of links for desktop view
  extraLinks?: ExtraLinkColumn; 
  featured?: FeaturedItem[];  
};
// or use `LucideIcon` if you're using Lucide

// Item inside `featured.items`
export type FeaturedItem = {
  title?: string;
  items: {
    label: string;
    description?: string;
    href?: string;
    icon?: string; // or LucideIcon
  }[]
};
