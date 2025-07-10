import { CardItem } from "@/types/use-case";

// data for remittance finance products
export const products: CardItem[] = [
    {      
      title: 'Set up banks to bank payments',
      description: 'Use Payments to initiate easy and secure online payments for a good or service, or set up a debit authorization for future payments.',
      href: '/product/payments',
    },
    {     
      title: 'Generate payments links instantly',
      description: 'Utilize Links to expedite payment collection. No more manual invoices or external payment machines!',
      href: '/products/links',
    },
    {      
      title: 'Experience more payment success',
      description: 'Leverage Balance to confirm that sufficient funds are available before initiating a charge or notify your customer of low funds, therefore reducing failures.',
      href: '/products/balance',
    },
    {      
        title: 'Get full view into customer accounts',
        description: 'Maximize Complete View to boost collections by obtaining debit authorization for all the bank accounts associated with your customer.',
        href: '/products/complete-view',
    },
    {      
        title: 'Benefit from enhance verification',
        description: 'Use Selfie Verification to confirm the identity of the customer when processing in-app payments.',
        href: '/products/self-verification',
    }
];
  