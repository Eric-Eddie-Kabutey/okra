// lib/navigation-data.ts
import type { NavCategory } from '@/types/navigation'
import {
	Fingerprint,
	ShieldCheck,
	CreditCard,
	Banknote,
	Landmark,
	User,
	Building,
	Briefcase,
	Handshake,
	Code,
	BookOpen,
	MessageSquare,
	Rss,
} from 'lucide-react'

export const NAV_CATEGORIES: NavCategory[] = [
	{
		title: 'Products',
		pageLink: { title: 'See all products', href: '/products' },
		links: [
			{
				label: 'Authentication',
				href: '/products/authentication',
				description: 'Verify financial account credentials',
				icon: ShieldCheck,
			},
			{
				label: 'Identity',
				href: '/products/identity',
				description: 'Verify customer identity',
				icon: Fingerprint,
			},
			{
				label: 'Income',
				href: '/products/income',
				description: 'Verify income and employment data',
				icon: Banknote,
			},
			{
				label: 'Transactions',
				href: '/products/transactions',
				description: 'Get comprehensive transaction data',
				icon: CreditCard,
			},
			{
				label: 'Balance',
				href: '/products/balance',
				description: 'Get account balance information',
				icon: Landmark,
			},
			{
				label: 'Payments',
				href: '/products/payments',
				description: 'Collect bank payments efficiently',
				icon: CreditCard,
				isBeta: true,
			},
		],
		extraLinks: {
			title: 'Global coverage',
			links: [
				{
					iconUrl: '/assets/icons/whats-new.svg',
					title: 'Bank coverage',
					description: 'See institutions and countries supported',
					href: '/bank-coverage',
				},
				{
					iconUrl: '/assets/icons/whats-new.svg',
					title: 'All in one place for product updates,roadmaps, and requests.',
					description: '',
					href: '#',
				},
			],
		},
	},
	{
		title: 'Use Cases',
		pageLink: { title: 'See all use-cases', href: '/use-cases' },
		links: [
			{
				label: 'Lending',
				href: '/use-cases/lending',
				description: 'Make smarter credit decisions',
				icon: Handshake,
			},
			{
				label: 'Digital Banking',
				href: '/use-cases/digital-banking',
				description: 'Build a better banking experience',
				icon: Building,
			},
			{
				label: 'Personal Finance',
				href: '/use-cases/personal-finance',
				description: 'Help customers manage their finances',
				icon: User,
			},
			{
				label: 'Remittance',
				href: '/use-cases/remittance',
				description: 'Make payment with ease',
				icon: User,
			},
			{
				label: 'Business finance',
				href: '/use-cases/business-finance',
				description: 'Plan for the feature',
				icon: User,
			},
		],
    extraLinks: {
      
			title: 'Featured customers story',
			links: [
        {
          iconUrl: '/assets/icons/patricia.svg',
					title: 'Patricia',
					description:
						'Discover how Patricia onboarded its customers with a 98% success rate through Okra’s Identity API.',
					href: '/bank-coverage',
				},
				{
					title: 'All in one place for product updates,roadmaps, and requests.',
					description: '',
					href: '#',
				},
			],
		},
	},
	{
		title: 'Developers',
		links: [
			{
				label: 'Get started',
				href: '/developers',
				description: 'View all developer resources',
				icon: BookOpen,
			},
			{
				label: 'Documentation',
				href: '#',
				description: 'Guides to integrate Okra products',
				icon: BookOpen,
			},
			{
				label: 'API Reference',
				href: '#',
				description: 'Complete reference for the Okra API',
				icon: Code,
			},
			{
				label: 'Developer community',
				href: '#',
				description: 'Ask questions and discussion ',
				icon: BookOpen,
			},
		],
		extraLinks: {
			title: 'Resources',
			links: [{ title: 'API status', description: '', href: '#' }],
		},
	},
	{
		title: 'Company',
		links: [
			{
				label: 'About Us',
				href: '/about-us',
				description: 'Learn more about Okra',
				icon: Building,
			},
			{
				label: 'Careers',
				href: '/careers',
				description: 'Find the right role for you',
				icon: Briefcase,
			},
			{
				label: 'Customers',
				href: '/customers',
				description: 'See how business use Okra',
				icon: MessageSquare,
			},
			{
				label: 'Get in touch',
				href: '/contact-us',
				description: 'Contact the Okra team',
				icon: Rss,
			},
			{
				label: 'For consumers',
				href: '/for-consumers',
				description: 'How Okra works for end users',
				icon: Rss,
			},
		],
		extraLinks: {
			title: 'From the blog',
      links: [
        {
          iconUrl: '/assets/icons/blog.svg',
          title: 'Read all articles',
          description: '',
          href: '/blogs'
        }
      ],
		},
	},
]
