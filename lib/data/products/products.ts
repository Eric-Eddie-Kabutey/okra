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
  

