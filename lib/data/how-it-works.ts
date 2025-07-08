// --- 4. Demo Implementation ---

import { AccordionItem } from "@/types/accordion";

// Data mirroring the provided UI images
export const howItWorksData: AccordionItem[] = [
    {
      id: 'consent',
      label: 'Obtain user consent',
      description: 'Customers are given information about the process and give Okra informed consent to process and authenticate their data.',
        imageUrl: '/assets/icons/auth/how-it-works/auth-consent.svg',
        imageAlt: 'Customers giving consent',
      progressColor: '#34d399', // emerald-400
    },
    {
      id: 'method',
      label: 'Choose an authentication method',
      description: 'Your customers authenticate through their preferred channel, from the internet to USSD channels.',
        imageUrl: '/assets/icons/auth/how-it-works/auth-connection.svg',
        imageAlt: 'Customers choosing authentication method',
      progressColor: '#60a5fa', // blue-400
    },
    {
      id: 'verify',
      label: 'Verify financial credentials',
      description: 'Your customers verify and connect their preferred bank account to your app, for free, in seconds.',
        imageUrl: '/assets/icons/auth/how-it-works/auth-authentication.svg',
        imageAlt: 'Customers verifying credentials',
      progressColor: '#f59e0b', // amber-500
    },
    {
      id: 'access',
      label: 'Access financial information',
      description: 'Once authenticated, you gain access to the financial information needed to power your application.',
      imageUrl: '/assets/icons/auth/how-it-works/auth-customers.svg',
      imageAlt: 'Customers accessing financial information',
      progressColor: '#a855f7', // purple-500
    },
  ];