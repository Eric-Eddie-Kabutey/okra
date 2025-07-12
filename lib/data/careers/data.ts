import { TeamMemberStory } from '@/types/careers';
import { ResourcesItem } from '@/types/resource'
import { CardItem } from '@/types/use-case'

// our values two paragraphs:
export const valuesParagraphs = [
  "We are building the impossible. We value a growth mindset over a fixed mindset, and encourage each other to boldly take on new approaches to solving problems for our customers.",
  "We empower you with all the context and tools you need to get things done, and we trust you'll take it from there leaving no stone unturned in the process.",
];

// product listing
export const careersProductList: CardItem[] = [
	 {
      iconUrl: "/assets/icons/guarantors.svg",
		title: 'Customer focused',
	  subtitle: 'Keep our customers happy.',
      description: 'We prioritise our efforts to make sure we are solving problems for our customers and enabling them to achieve their long term goals.',      
    },
    {
      iconUrl: "/assets/icons/idea.svg",
		title: 'Idea meritocracy',
	  subtitle: 'The best ideas wi',
      description: 'We think independently, critically and from first principles. We evaluate the quantity and quality of the data presented when making decisions.',      
    },
    {
      iconUrl: "/assets/icons/speed.svg",
		title: 'Speed',
	  subtitle: 'Move fast and launch quickly.',
      description: 'As a team, speed is one of our major weapons. We act with urgency, learn quickly and are biased towards quick decision making & execution.',

	},
	 {
      iconUrl: "/assets/icons/quality.svg",
		title: 'World-class execution',
	  subtitle: 'Be a master of your craft & get it done.',     

	},
	  {
      iconUrl: "/assets/icons/trust.svg",
		title: 'Trust',
	  subtitle: 'Accountability, security, & integrity.',
      description: 'We set clear expectations, are reliable and hold ourselves accountable. Security is top of mind for us at all times.',

    },
]

export const resourcesData: ResourcesItem[] = [
    {
		id: 1,
		imageUrl: '/assets/icons/health-insurance.svg',
		bgColor: 'bg-[#f6df03]',
		title: 'Health insurance',
        description: "Every employee is entitled to paid health insurance.",        
    },
    {
		id: 2,
		imageUrl: '/assets/icons/hybrid-system.svg',
		bgColor: 'bg-[#7664fe]',
		title: 'A hybrid workplace',
        description: "Some employees prefer to get their work done remotely, others prefer to work around team members - we make room for both!",        
    },
	{
		id: 3,
		imageUrl: '/assets/icons/flexible-hours.svg',
		bgColor: 'bg-[#b5f95a]',
		title: 'Flexible working hours',
        description: "While working hours are set to align with the hours at our HQ in Nigeria, we encourage our team to work at a schedule that blends with their lifestyle as long as they are responsive, reliable and productive.",        
    },
    {
		id: 4,
		imageUrl: '/assets/icons/referral-bonus.svg',
		bgColor: 'bg-[#222c3b]',
		title: 'Referral Bonus',
        description: "While we provide an incentive for anyone on the internet to refer great candidates within their network to Okra, we prioritise candidates referred by our team members.",        
    },
    {
		id: 5,
		imageUrl: '/assets/icons/yearly-retreat.svg',
		bgColor: 'bg-[#f6df03]',
		title: 'Yearly Offsites/Retreats',
        description: "Every year, we will slow things down for a time at the end of the year to reflect, bond and strategise as a team. As our mission is inherently to transform the African continent, we want to explore various parts of Africa together.",        
	},
	{
		id: 6,
		imageUrl: '/assets/icons/housing-allowance.svg',
		bgColor: 'bg-[#7664fe]',
		title: 'Housing Allowance (HQ)',
        description: "Okra provides a subsidised housing allowance for employees in Nigeria to opt in to. This housing allowance is designed to encourage more employees to work closer to our HQ.",        
	},
	{
		id: 7,
        imageUrl: '/assets/icons/food-fridays.svg',
        bgColor: 'bg-[#b5f95a]',
		title: 'Fresh Fruits, Snacks & Food Friday (HQ)',		
        description: "We have fresh fruits, and snacks available to anyone working from our office, and there is such a thing as a 'free lunch' with us.",        
	},
	{
		id: 4,
		imageUrl: '/assets/icons/gamestation.svg',
		bgColor: 'bg-[#222c3b]',
		title: 'Gamestation (HQ)',
        description: "Okra is committed to providing opportunities for employees to relax or de-stress at the office. We have an exciting catalogue of video games for anyone who wants to take some time away from work.",        
	},	
]

// team behind Okra
export const teamStoriesData: TeamMemberStory[] = [
	{
		id: 1,
		name: 'Ital Hersch',
		role: 'Senior Software Engineer',
		quote: "That’s an interesting one, and I can’t say for sure. However, a couple of months before my first anniversary at Reblaze, I started to compare career paths in cybersecurity and fintech. For aome reason, the thought of switching to fintech came up because, from the outside, it looked fast-paced, and I loved that. Thankfully, I was not disappointed.",
		imageUrl: '/assets/image/careers/people-itai.png', // Placeholder
		bgColor: 'bg-indigo-600',
		accentColor: 'bg-yellow-400',
	},
	{
		id: 2,
		name: 'Dayo Fasan',
		role: 'Customer Success Lead',
		quote: "The People, the Vision, and the Culture. The people are super friendly and willing to help at every point, and averyone understands the importance of their role and how it fits into a collective in driving growth. Collaboration is super easy, and the culture makes tasking work fun and fulfilling at the same time.",
		imageUrl: '/assets/image/careers/people-dayo.png', // Placeholder
		bgColor: 'bg-teal-600',
		accentColor: 'bg-yellow-400',
	}
];

