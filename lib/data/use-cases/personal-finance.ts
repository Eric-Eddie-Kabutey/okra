import { CustomerStoryType } from "@/types/customer-stroy";
import { CardItem } from "@/types/use-case";

// data for personal finance products
export const products: CardItem[] = [
    {      
      title: 'Understand customer spending patterns',
      description: 'Utilize Spending Patterns to analyze your customers’ transaction data to improve pattern recognition and provide smarter advice.',
      href: '/product/spending-patterns',
    },
    {     
      title: 'Help customers budget their finances',
      description: 'Maximize Income and Transactions to build a performant budget tracker for your customers that analyzes their income, debt history, and transactions.',
      href: '/products/income',
    },
    {      
      title: 'Inspire your customer to save',
      description: 'Leverage Transactions to get enriched and categorized customer expenditure data, so you can nudge them to save more.',
      href: '/products/transactions',
    },
    {      
        title: 'Help customer manage their balance',
        description: 'Use Balance to help your customers check their real-time balances across all linked bank accounts.',
        href: '/products/balance',
    }
];
  

// customer story data for personal finance
// Create three demo entries from the one provided story, as requested.
export const customerStoriesData: CustomerStoryType[] = [
    {
        id: 1,
        name: 'Chetan Seth',
        role: 'CEO',
        company: 'Autocheck',
        message:
            '"Okra’s bank statement service extends to both individual customers as well as small and medium enterprises — which are the bedrock of the Nigerian economy. Our partnership with Okra has helped us achieve the truly digital auto loan offering for our customers."',
        imageUrl: 'https://placehold.co/200x200/E2E8F0/475569?text=JJ',
    },
    {
        id: 2,
        name: 'Jubril Juma',
        role: 'Head of Product Strategy',
        company: 'Renmoney',
        message:
            'The integration process was seamless, and the support from the Okra team has been top-notch, allowing us to focus on our core business.',
        imageUrl: 'https://placehold.co/200x200/D1FAE5/1F2937?text=JJ',
    },
    {
        id: 3,
        name: 'Jubril Juma',
        role: 'Head of Product Strategy',
        company: 'Renmoney',
        message:
            "We've seen a significant improvement in our user onboarding and verification times since partnering with Okra. It's a game-changer for digital lending.",
        imageUrl: 'https://placehold.co/200x200/DBEAFE/1E3A8A?text=JJ',
    },
]