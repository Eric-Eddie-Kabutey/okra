import { CardItem } from "@/types/use-case";

export const balanceProductListWithoutHeading: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/balance/real-time-balance.svg",
      title: 'Authentication is 100% free',
      description: 'View your customers’ available and ledger balances in real-time, across accounts.',      
    },
    {
      iconUrl: "/assets/icons/auth/balance/customer-experience.svg",
      title: 'Improve your customer experience',
      description: 'Inform your customers about low balances to provide clarity payments that could fail due to that.',      
    },
    {
      iconUrl: "/assets/icons/auth/balance/higher-payments.svg",
      title: 'Higher payment success',
      description: 'Balance can be used in combination with payments to confirm the funds exist before processing, therefore reducing failures.',      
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
  
// products listing with a shaped card
// Data mirroring the provided UI image
export const relatedProductsData: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/balance/transactions.svg",
      title: 'Balance',
      description: 'With successful authentication, get account balance information.',
      href: '#balance',
    },
    {
      iconUrl: "/assets/icons/auth/balance/payments.svg",
      title: 'Transactions',
      description: 'With successful authentication, access comprehensive transaction data.',
      href: '#transactions',
    },
    {
      iconUrl: "/assets/icons/auth/balance/transactions.svg",
      title: 'Payments',
      description: 'Complete debit authorization to collect bank payments efficiently.',
      href: '#payments',
    },
  ];