import { CardItem } from "@/types/use-case";

export const paymentsProductListWithoutHeading: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/payments/conversions.svg",
      title: 'Boost conversions',
      description: 'Check your customer’s account balance before you initiate a payment, and capture payments seamlessly against any of your customer’s bank accounts without worrying about insufficient funds.',      
    },
    {
      iconUrl: "/assets/icons/auth/payments/revenue-purple.svg",
      title: 'Increase revenue',
      description: "Enable customers to pay in a few clicks online, avoid error-prone manual processes, and benefit from higher conversion rates than cards.",      
    },
    {
      iconUrl: "/assets/icons/auth/payments/funds-purple.svg",
      title: 'Recover partial funds',
      description: 'When a customer does not have the full payment amount, debit partial funds periodically and enhance loan recovery.',      
    },
  ];

// Data mirroring the provided UI image
export const paymentsProductDetails: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/payments/remittance.svg",
      title: 'Remittance',
      description: 'Initiate easy and secure online payments for your good and services, and say goodbye to inefficient manual processes.',
      href: '/use-case/remittance',
    },
    {
      iconUrl: "/assets/icons/auth/payments/lending.svg",
      title: 'Lending',
      description: 'Enhance loan recovery with debit authorization for future payments and the ability to collect partial funds.',
      href: 'use-cases/lending',
    },
    {
      iconUrl: "/assets/icons/auth/payments/digital-banks.svg",
      title: 'Digital banks',
      description: 'Enable easy wallet top-up and effortless transfers between accounts for your customers across any bank.',
      href: 'use-cases/digital-banks',
    },
];
  
// products listing with a shaped card
// Data mirroring the provided UI image
export const paymentsRelatedProductsData: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/payments/balance.svg",
      title: 'Links',
      description: 'With successful authentication, get account balance information.',
      href: '/products/links',
    },
    {
      iconUrl: "/assets/icons/auth/payments/authentication.svg",
      title: 'Authentication',
      description: 'complete debit authorization to collect bank payments efficiently',
      href: '/products/authentication',
    },
    {
      iconUrl: "/assets/icons/auth/payments/balance.svg",
      title: 'Balance',
      description: 'Check balance before initiating charge to reduce failed payments',
      href: '/products/balance',
    },
  ];