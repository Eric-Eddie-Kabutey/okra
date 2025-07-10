import Image from 'next/image'

import { Hero } from '@/components/shared/hero'
import { UseCasesSection } from '@/components/shared/use-cases'
import { products } from '@/lib/data/use-cases/business-finance-data'

export default function BusinessFinancePage() {
    return (
        <>
            <Hero
                iconUrl='/assets/icons/financial-management.svg'
                tagline='business finance'
                title='Optimize your business finance processes'
                description='Build business finance optimization tools to improve your bookkeeping, payroll, revenue projections, and reconciliation between accounts.'
                buttonText='Get in touch'
                mainImageUrl='/assets/image/use-cases/business-finance-hero.svg'
                trustedLogos={[
                    {
                        src: '/assets/icons/blackcopper.svg',
                        alt: 'Blackcopper  icon',
                    },
                    { src: '/assets/icons/kippa.svg', alt: 'Kippa icon' },                    
                ]}
            />

                {/* product listing with  tagline, heading, description and grid-col-2 which is conditionally pass*/}
                <div className='bg-[#f4f6f8]'>
                <UseCasesSection
                    tagline='Products'
                    heading='Build with products that give you more control over your business finances.'
                    description='Learn how our suite of products can help your business in ways beyond simply authorizing accounts.'
                    // check the props definition: default is 3 cols
                    desktopCols={2} // conditionally grid-col-2; it could be 3 0r 4
                    bgColor='#f4f6f8'
                    cards={products}
                />
            {/* gray background: #f4f6f8 for product listing and image */}
                <div className="container max-w-5xl mx-auto flex flex-col items-center justify-center">

                <Image src="/assets/image/use-cases/business-finance-products.svg" alt="lending product image" width={800} height={800} className="object-fill md:-mb-8" />
                </div>

            </div>

            {/* CTA  */}

        </>
    )
}
