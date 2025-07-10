import { CustomerStoryType } from "@/types/customer-stroy";
import { CardItem } from "@/types/use-case";

// data for lending products
export const digitalBanksProducts: CardItem[] = [
    {      
      title: 'View the transaction patterns of your customers',
      description: 'Study the transaction patterns of your customers and build a credit verification system to provide instant loans.',
      href: '/product/transactions',
    },
    {     
      title: 'Ensure higher payback rates',
      description: 'Use Balance to collect partial payments when the full amount is unavailable instead of a failed payment.',
      href: '/products/balance',
    },
    {      
      title: 'Inspire your customer to save',
      description: 'Leverage Transactions to get enriched and categorized customer expenditure data, so you can nudge them to save more.',
      href: '/products/transactions',
    },
    {      
        title: 'Reduce fraudulent registrations',
        description: 'Use Complete View to see the full picture of all financial accounts to ensure you have sufficient data to make decisions.',
        href: '/products/identity',
    }
];
  

// customer review data for lending
// Create three demo entries from the one provided story, as requested.
export const digitalBanksCustomerStoriesData: CustomerStoryType[] = [
    {
        id: 1,
        name: 'Tierman Kennedy',
        role: 'CEO',
        company: 'Umba',
        message:
            'Okra allows Umba users to seamlessly add their bank accounts to the service, and supply their transaction history, without clunky document uploads and OCR approaches. Our customers can then obtain better-tailored services, as Umba has a far better understanding of their financial profile. This technology is allowing us to learn more and improve our offering more with every customer that joins.',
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