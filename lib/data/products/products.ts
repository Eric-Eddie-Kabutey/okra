import { CardItem } from "@/types/use-case";
import React from "react";


export const USE_CASES: UseCase[] = [
  {
    id: 'lending',
    iconSrc: '/assets/icons/business/lending.svg',
    category: 'Lending',
    title: 'Give out loans confidently',
    description: 'With successful authentication, get account balance information',
    href: '/use-cases/lending',
  },  
];

export type UseCase = {
    id: string;
    iconSrc: string;
    category: string;
    title: React.ReactNode;
    description: string;
    href: string;
};
  

// list for products page
export const productsList: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/payments/balance.svg",
      title: 'Authentication',
      description: 'With successful authentication, get account balance information.',
      href: '/products/links',
    },
    {
      iconUrl: "/assets/icons/auth/payments/authentication.svg",
      title: 'Transactions',
      description: 'complete debit authorization to collect bank payments efficiently',
      href: '/products/authentication',
    },
    {
      iconUrl: "/assets/icons/auth/payments/balance.svg",
      title: 'Balance',
      description: 'Check balance before initiating charge to reduce failed payments',
      href: '/products/balance',
  },
  {
    iconUrl: "/assets/icons/auth/payments/balance.svg",
    title: 'Identity',
    description: 'With successful authentication, get account balance information.',
    href: '/products/links',
  },
  {
    iconUrl: "/assets/icons/auth/payments/authentication.svg",
    title: 'Income',
    description: 'complete debit authorization to collect bank payments efficiently',
    href: '/products/authentication',
  },
  {
    iconUrl: "/assets/icons/auth/payments/balance.svg",
    title: 'Payments',
    beta: "beta",
    description: 'Check balance before initiating charge to reduce failed payments',
    href: '/products/balance',
  },
  ];

