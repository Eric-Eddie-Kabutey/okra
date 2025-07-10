import Image from 'next/image'

import { Hero } from '@/components/shared/hero'
import { UseCasesSection } from '@/components/shared/use-cases'
import { CustomerStory } from '@/components/lending/customer-story'

import { customerStoriesData, products } from '@/lib/data/use-cases/personal-finance'

export default function DigitalBanksPage() {
    return (
        <>
            <Hero
                iconUrl='/assets/icons/personal-finance.svg'
                tagline='personal finance'
                title='Access crucial building blocks'
                description='Grow your market share and expand your offerings through richer data points and features that lower operational risks.'
                buttonText='Get in touch'
                mainImageUrl='/assets/image/use-cases/personal-finance-hero.svg'
                trustedLogos={[
                    {
                        src: '/assets/icons/trove.svg',
                        alt: 'Trove  icon',
                    },
                    { src: '/assets/icons/chaka.svg', alt: 'Chaka icon' },
                    { src: '/assets/icons/umba.svg', alt: 'Umba icon' },
                ]}
            />

                {/* product listing with  tagline, heading, description and grid-col-2 which is conditionally pass*/}
                <div className='bg-[#f4f6f8]'>
                <UseCasesSection
                    tagline='Products'
                    heading='Build with products that strengthen personal finance'
                    description='Learn how our suite of products can help your business deliver awesome finance services.'
                    // check the props definition: default is 3 cols
                    desktopCols={2} // conditionally grid-col-2; it could be 3 0r 4
                    bgColor='#f4f6f8'
                    cards={products}
                />
            {/* gray background: #f4f6f8 for product listing and image */}
                <div className="container max-w-5xl mx-auto flex flex-col items-center justify-center">

                <Image src="/assets/image/use-cases/personal-finance-products.svg" alt="lending product image" width={800} height={800} className="object-fill md:-mb-8" />
                </div>

            </div>

            {/* customers stories */}
            <CustomerStory
                    tagline='Customer Story'
                    title='Discover how Autochek uses Okra to power the future of automobile transactions.'
                    stories={customerStoriesData}
                />

        </>
    )
}
