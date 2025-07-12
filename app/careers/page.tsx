import { CareerHero } from '@/components/careers/hero'
import { OurValues } from '@/components/careers/our-values'
import { UseCasesSection } from '@/components/shared/use-cases'
import { Referrals } from '@/components/careers/referrals'
import { RecentPressSection } from '@/components/about/highlight'

import {
	careersProductList,
	resourcesData,
	valuesParagraphs,
} from '@/lib/data/careers/data'
import { MeetTheTeamDemo } from '@/components/careers/meet-okra'
import { OpenRolesDemo } from '@/components/careers/jobs'

export default function CareersPage() {
	return (
		<>
			{/* careers here with a text-area and showcase area: decorated with video */}
			<CareerHero
				tagline='CAREERS'
				heading={
					<>Help us build the impossible in Africa and beyond together.</>
				}
				description='Join us to build the open finance infrastructure that will empower millions of developers and businesses changing the world, and we will help you unlock your true potential.'
				cta={{ label: 'See open positions', targetId: 'footer' }} // Make sure you have an element with id="footer" on your page
				imageUrl='/assets/image/careers/careers-cover.png' // Placeholder - replace with your image
				videoUrl='https://www.youtube.com/embed/dQw4w9WgXcQ' // Example video
			/>

			{/* our values */}
			<OurValues
				tagline='OUR VALUES'
				title={<>A team built on self-drive, ownership and trust</>}
				paragraphs={valuesParagraphs}
				cta={{ label: 'Learn more', href: '#' }}
			/>

			{/* product listing */}
			<UseCasesSection cards={careersProductList} />

			{/* CTA referrals */}
			<Referrals
				title='Refer to earn'
				description='You can earn up to $1000 for every engineer you refer that gets hired. Check out our open roles and start referring!'
				cta={{ label: 'Refer a friend', href: '#' }}
				imageUrl='/assets/icons/careers-refer.svg' // Placeholder image URL
			/>

			{/* meet people behind okra */}
			<MeetTheTeamDemo />

			{/* our benefits */}
			<RecentPressSection
				tagline='resources'
				heading='Benefits and perks'
				description='At Okra we work smart and play hard. We provide a flexible and conducive work environment for individuals to deliver their best and reach their maximum potential.'
				decorated={true}
				items={resourcesData}
			/>

			{/* apply section rendered conditionally */}
			<OpenRolesDemo /> 
		</>
	)
}
