import { CardItem } from "@/types/use-case";

// data for remittance finance products
export const products: CardItem[] = [
    {      
      title: 'Reduce admin work',
      description: 'Use Balance and Transactions to get an aggregated view of the business metrics digitally rather than logging in to or going to multiple locations.',
      href: '/product/balance',
    },
    {     
      title: 'Simplify business expense tracking',
      description: 'Use Transactions and Identity to match employee expenses in appropriate categories, automatically.',
      href: '/products/transactions',
    },
    {      
      title: 'Faster payroll services',
      description: 'Leverage Payments to securely deposit payroll funds directly into authorized employee accounts.',
      href: '/products/payments',
    },
    {      
        title: 'Faster invoicing with direct deposit',
        description: 'Leverage Payments to securely deposit payroll funds directly into authorized employee accounts.',
        href: '/products/income',
    },
    {      
        title: 'Reconciliation between business accounts',
        description: 'If you have multiple business accounts to manage funds, use Reconciliation to get a simplified view across all accounts and make sure your books are balanced.',
        href: '/products/transactions',
    }
];
  