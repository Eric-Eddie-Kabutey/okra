import { CardItem } from "@/types/use-case";

// Data mirroring the provided UI image
export const aboutProducts: CardItem[] = [
    {
      iconUrl: "/assets/icons/careers.svg",
      title: 'Careers',
      description: 'Join us as we journey to build the future of open finance in Africa.',
      href: '/careers',
    },
    {
      iconUrl: "/assets/icons/contact.svg",
      title: 'Talk to sales',
      description: 'Get support and quick answers to questions you have about our products.',
      href: '/contact-us',
    },
    {
      iconUrl: "/assets/icons/docs-purple.svg",
      title: 'Okra blog',
      description: 'Learn about te amazing things that you can build with Okra',
        href: '/blogs',
      target: true,
    },
];