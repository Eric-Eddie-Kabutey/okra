import { CardItem } from "@/types/use-case";

// Data mirroring the provided UI image
export const resources: CardItem[] = [
    {
      iconUrl: "/assets/icons/slack.svg",
      title: 'Developer community',
      description: 'Join us as we journey to build the future of open finance in Africa.',
        href: '/Join community',
        target: true,
    },    
    {
      iconUrl: "/assets/icons/docs-purple.svg",
      title: 'developer blog',
      description: 'Learn about te amazing things that you can build with Okra',
        href: '/blogs',
      target: true,
    },
];