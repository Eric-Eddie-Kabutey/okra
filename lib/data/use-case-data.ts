import { CardItem } from "@/types/use-case";

export const cardsDataWithoutHeading: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/free.svg",
      title: 'Authentication is 100% free',
      description: 'Instantly authenticate any of your customer’s bank account(s) and enable access to use data and payments products',      
    },
    {
      iconUrl: "/assets/icons/auth/coverage.svg",
      title: 'Unrivaled coverage',
      description: 'Okra offers you access to the most extensive coverage of financial institutions across Africa —banks and traditional.',      
    },
    {
      iconUrl: "/assets/icons/auth/prevent-fraud.svg",
      title: 'Prevent fraudulent signups',
      description: 'A thorough customer verification process helps lessen the likelihood of your product and service being used dishonestly.',      
    },
  ];

// Data mirroring the provided UI image
export const cardsData: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/personal-finance.svg",
      title: 'Personal Finance',
      description: 'Okra consolidates financial data from multiple sources and categorizes transaction data, making it easy to use and analyze.',
      href: '#',
    },
    {
      iconUrl: "/assets/icons/auth/lending.svg",
      title: 'Lending',
      description: 'Users enter their online credentials and Okra instantly authenticates their account to enable bank-to-bank payments.',
      href: '#',
    },
    {
      iconUrl: "/assets/icons/auth/financial-management.svg",
      title: 'Business Finance',
      description: 'Use real-time data insights to make budgeting and planning decisions to scale your business.',
      href: '#',
    },
  ];