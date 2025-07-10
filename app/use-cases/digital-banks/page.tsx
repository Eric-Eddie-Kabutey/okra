import { CustomerStory } from '@/components/lending/customer-story'
import { Hero } from '@/components/shared/hero'
import { UseCasesSection } from '@/components/shared/use-cases'
import { digitalBanksCustomerStoriesData, digitalBanksProducts } from '@/lib/data/digital-banks/data'
import Image from 'next/image'

export default function DigitalBanksPage() {
    return (
        <>
            <Hero
                iconUrl='/assets/icons/use-cases/digital-banks.svg'
                tagline='digital banks'
                title='Access crucial building blocks'
                description='Grow your market share and expand your offerings through richer data points and features that lower operational risks.'
                buttonText='Get in touch'
                mainImageUrl='/assets/image/use-cases/digital-banks-hero.svg'
                trustedLogos={[
                    {
                        src: '/assets/icons/umba.svg',
                        alt: 'Umba  icon',
                    },
                    { src: '/assets/icons/carbon.svg', alt: 'Carbon icon' },
                    { src: '/assets/icons/fairmoney.svg', alt: 'Fairmoney icon' },
                ]}
            />

                {/* product listing with  tagline, heading, description and grid-col-2 which is conditionally pass*/}
                <div className='bg-[#f4f6f8]'>
                <UseCasesSection
                    tagline='Products'
                    heading='Build with products that can scale your digital banking solutions.'
                    description='Learn how our suite of products can help your business deliver amazing digital banking user experiences.'
                    // check the props definition: default is 3 cols
                    desktopCols={2} // conditionally grid-col-2; it could be 3 0r 4
                    bgColor='#f4f6f8'
                    cards={digitalBanksProducts}
                />
            {/* gray background: #f4f6f8 for product listing and image */}
                <div className="container max-w-5xl mx-auto flex flex-col items-center justify-center">

                <Image src="/assets/image/use-cases/digital-banks-products.svg" alt="lending product image" width={800} height={800} className="object-fill md:-mb-8" />
                </div>

            </div>

            {/* customers stories */}
            <CustomerStory
                    tagline='Customer Story'
                    title='Umba is Building an Inclusive Digital Bank with Okra'
                    stories={digitalBanksCustomerStoriesData}
                />

        </>
    )
}
