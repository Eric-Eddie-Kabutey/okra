import { CustomerStory } from '@/components/lending/customer-story'
import { Hero } from '@/components/shared/hero'
import { UseCasesSection } from '@/components/shared/use-cases'
import { customerStoriesData, lendProducts } from '@/lib/data/lending/data'
import Image from 'next/image'

export default function LendingPage() {
	return (
		<>
			<Hero
				iconUrl='/assets/icons/use-cases/lending.svg'
				tagline='lending'
				title='Give out loans confidently'
				description='Match customers with sustainable loans in real-time, and lower your default rates.'
				buttonText='Get in touch'
				mainImageUrl='/assets/image/use-cases/lending-hero.svg'
				trustedLogos={[
					{
						src: '/assets/icons/use-cases/renmoney.svg',
						alt: 'Renmoney use-cases icon',
					},
					{ src: '/assets/icons/use-cases/carbon.svg', alt: 'Carbon icon' },
					{ src: '/assets/icons/use-cases/autochek.svg', alt: 'Autochek icon' },
				]}
			/>

                {/* product listing with  tagline, heading, description and grid-col-2 which is conditionally pass*/}
                <div className='bg-[#f4f6f8]'>
                <UseCasesSection
                    tagline='Products'
                    heading='What can you build with Okra Authentication?'
                    description='Learn how our suite of products can help your lending business determine the credit risk of potential customers.'
                    // check the props definition: default is 3 cols
                    desktopCols={2} // conditionally grid-col-2; it could be 3 0r 4
                    bgColor='#f4f6f8'
                    cards={lendProducts}
                />
            {/* gray background: #f4f6f8 for product listing and image */}
                <div className="container max-w-5xl mx-auto flex flex-col items-center justify-center">

                <Image src="/assets/image/lending/lending-products.svg" alt="lending product image" width={800} height={800} className="object-fill md:-mb-8" />
                </div>

            </div>

            {/* customers stories */}
            <CustomerStory
                    tagline='Customer Story'
                    title='Renmoney Partners with Okra to Power Digital Lending Platform'
                    stories={customerStoriesData}
                />

		</>
	)
}
