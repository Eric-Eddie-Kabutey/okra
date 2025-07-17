// lib/navigation-data.ts
import type { NavCategory } from '@/types/navigation'


export const NAV_CATEGORIES: NavCategory[] = [
	{
        title: 'Products',
        href: "#",
		pageLink: { title: 'See all products', href: '/products' },
		links: [
			{
				label: 'Authentication',
				href: '/products/authentication',
				description: 'Verify financial account credentials',
				icon: "/assets",
			},
			{
				label: 'Identity',
				href: '/products/identity',
				description: 'Verify customer identity',
				icon: "/assets",
			},
			{
				label: 'Income',
				href: '/products/income',
				description: 'Verify income and employment data',
				icon: "/assets",
			},
			{
				label: 'Transactions',
				href: '/products/transactions',
				description: 'Get comprehensive transaction data',
				icon: "/assets",
			},
			{
				label: 'Balance',
				href: '/products/balance',
				description: 'Get account balance information',
				icon: "/assets",
			},
			{
				label: 'Payments',
				href: '/products/payments',
				description: 'Collect bank payments efficiently',
				icon: "/assets",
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
        href: "#",
		pageLink: { title: 'See all use-cases', href: '/use-cases' },
		links: [
			{
				label: 'Lending',
				href: '/use-cases/lending',
				description: 'Make smarter credit decisions',
				icon: "/assets",
			},
			{
				label: 'Digital Banking',
				href: '/use-cases/digital-banking',
				description: 'Build a better banking experience',
				icon: "/assets",
			},
			{
				label: 'Personal Finance',
				href: '/use-cases/personal-finance',
				description: 'Help customers manage their finances',
				icon: "/assets",
			},
			{
				label: 'Remittance',
				href: '/use-cases/remittance',
				description: 'Make payment with ease',
				icon: "/assets",
			},
			{
				label: 'Business finance',
				href: '/use-cases/business-finance',
				description: 'Plan for the feature',
				icon: "/assets",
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
        href: "#",
		links: [
			{
				label: 'Get started',
				href: '/developers',
				description: 'View all developer resources',
				icon: "/assets",
			},
			{
				label: 'Documentation',
				href: '#',
				description: 'Guides to integrate Okra products',
				icon: "/assets",
			},
			{
				label: 'API Reference',
				href: '#',
				description: 'Complete reference for the Okra API',
				icon: "/assets",
			},
			{
				label: 'Developer community',
				href: '#',
				description: 'Ask questions and discussion ',
				icon: "/assets",
			},
		],
		extraLinks: {
			title: 'Resources',
			links: [{ title: 'API status', description: '', href: '#' }],
		},
	},
	{
        title: 'Company',
        href: "#",
		links: [
			{
				label: 'About Us',
				href: '/about-us',
				description: 'Learn more about Okra',
				icon: "/assets",
			},
			{
				label: 'Careers',
				href: '/careers',
				description: 'Find the right role for you',
				icon: "/assets",
			},
			{
				label: 'Customers',
				href: '/customers',
				description: 'See how business use Okra',
				icon: "/assets",
			},
			{
				label: 'Get in touch',
				href: '/contact-us',
				description: 'Contact the Okra team',
				icon: "/assets",
			},
			{
				label: 'For consumers',
				href: '/for-consumers',
				description: 'How Okra works for end users',
				icon: "/assets",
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
