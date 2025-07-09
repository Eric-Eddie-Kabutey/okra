import { CustomerStoryType } from "@/types/customer-stroy";
import { CardItem } from "@/types/use-case";

// data for lending products
export const lendProducts: CardItem[] = [
    {      
      title: 'Verify customer identity',
      description: 'Use Identity to significantly reduce the possibility of fraud by confirming customer data.',
      href: '/product/identity',
    },
    {     
      title: 'Verify income',
      description: 'se Income to quickly verify the employment and income of your customers.',
      href: '/products/income',
    },
    {      
      title: 'Issue loans payouts and collection',
      description: 'Use Payments to collect secure and swift payments in your loan settlement processes.',
      href: '/products/payments',
    },
    {      
        title: 'Reduce risk with credit risk guarantor',
        description: 'Leverage Guarantors to collect payments from your customer’s guarantors if the customer defaults.',
        href: '/products/guarantors',
    },
    {      
        title: 'Manage credit risk with complete view',
        description: 'Use Complete View to see the full picture of all financial accounts to ensure you have sufficient data to make decisions.',
        href: '/products/complete-view',
    }
];
  

// customer review data for lending
// Create three demo entries from the one provided story, as requested.
export const customerStoriesData: CustomerStoryType[] = [
	{
		id: 1,
		name: 'Jubril Juma',
		role: 'Head of Product Strategy',
		company: 'Renmoney',
		message:
			'Working with Okra has been immensely valuable. Their continuous drive to push innovation boundaries in a complex market like Nigeria will unlock more paths for businesses like ours to provide much needed convenient solutions to our users.',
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