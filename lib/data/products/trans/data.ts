import { CardItem } from "@/types/use-case";

export const transProductListWithoutHeading: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/trans/transaction-history.svg",
      title: 'View up to 2 years of transaction history',
      description: 'We’ve got you covered if you want to look back for 3 months or 2 years. Historical transactional statements will give insights into the spending habits of your users.',      
    },
    {
      iconUrl: "/assets/icons/auth/trans/new-transactions.svg",
      title: 'Get notified of new transactions',
      description: "Listen for new transactions on the user's account to make sure you have updated balance or spending information.",      
    },
    {
      iconUrl: "/assets/icons/auth/trans/refresh-transactions.svg",
      title: 'Refresh to pull new transactions',
      description: 'Call for new transactions on when you see new activity on the account or refresh periodically on a set schedule.',      
    },
  ];

// Data mirroring the provided UI image
export const transProductDetails: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/trans/authentication.svg",
      title: 'Authentication',
      description: 'Verify financial account credential to access comprehensive transaction data',
      href: '/products/authentication',
    },
    {
      iconUrl: "/assets/icons/auth/trans/balance.svg",
      title: 'Balance',
      description: 'Understanding balance trend by analysing transaction data',
      href: '#',
    },
    {
      iconUrl: "/assets/icons/auth/trans/balance.svg",
      title: 'Insights',
      description: 'Understanding transaction across accounts with full financial insights',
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