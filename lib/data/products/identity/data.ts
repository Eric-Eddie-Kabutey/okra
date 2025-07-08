import { CardItem } from "@/types/use-case";

export const identityProductListWithoutHeading: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/identity/onboarding.svg",
      title: 'Speed up onboarding',
      description: 'Improve your onboarding churn. Reduce your onboarding steps by integrating Okra Identity.',      
    },
    {
      iconUrl: "/assets/icons/auth/identity/real-time-data.svg",
      title: 'Enhanced KYC with verified bank data',
      description: "Reduce fraud by knowing exactly who your customers are. Cross verify between bank data, selfies, address, geolocation, and more.",      
    },
    {
      iconUrl: "/assets/icons/auth/identity/personalizations.svg",
      title: 'Personalization at scale',
      description: 'Return all information required for onboarding to your application from a single point on the Okra widget that can be used to personalize the UX.',      
    },
  ];

// Data mirroring the provided UI image
export const transProductDetails: CardItem[] = [
    {
      iconUrl: "/assets/icons/auth/identity/authentication.svg",
      title: 'Authentication',
      description: 'Verify financial account credential to access comprehensive transaction data',
      href: '/products/authentication',
    },
    {
      iconUrl: "/assets/icons/auth/identity/balance.svg",
      title: 'Balance',
      description: 'Understanding balance trend by analysing transaction data',
      href: '#',
    },
    {
      iconUrl: "/assets/icons/auth/identity/balance.svg",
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