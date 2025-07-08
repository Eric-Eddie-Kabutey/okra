import { CardItem } from "@/types/use-case";

export const incomeProductListWithoutHeading: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/income/business-companies.svg",
      title: 'Robust registered company coverage',
      description: 'Income sources are identified across all registered companies in Nigeria with growing coverage in South Africa and Kenya.',      
    },
    {
      iconUrl: "/assets/icons/auth/income/income-history.svg",
      title: 'Project income with confidence',
      description: "Receive 1 and 2-year projections with a range or confidence based on the finance history of each individual.",      
    },
    {
      iconUrl: "/assets/icons/auth/income/incomes.svg",
      title: 'Optimized across the financial profile',
      description: 'Okra analyzes the income data across all financial accounts owned by the user to increase accuracy.',      
    },
  ];

// Data mirroring the provided UI image
export const transProductDetails: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/income/authentication.svg",
      title: 'Authentication',
      description: 'Verify financial account credential to access comprehensive transaction data',
      href: '/products/authentication',
    },
    {
      iconUrl: "/assets/icons/auth/income/balance.svg",
      title: 'Balance',
      description: 'Understanding balance trend by analysing transaction data',
      href: '#',
    },
    {
      iconUrl: "/assets/icons/auth/income/balance.svg",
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