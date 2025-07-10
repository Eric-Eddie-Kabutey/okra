import Image from 'next/image'

import { Hero } from '@/components/shared/hero'
import { UseCasesSection } from '@/components/shared/use-cases'
import { products } from '@/lib/data/use-cases/remittance-data'

export default function DigitalBanksPage() {
    return (
        <>
            <Hero
                iconUrl='/assets/icons/remittance.svg'
                tagline='remittance'
                title='Make payments with ease'
                description='Leverage bank to bank payments to boost conversions and increase your revenue.'
                buttonText='Get in touch'
                mainImageUrl='/assets/image/use-cases/remittance-hero.svg'
                trustedLogos={[
                    {
                        src: '/assets/icons/paga.svg',
                        alt: 'Paga  icon',
                    },
                    { src: '/assets/icons/interswitch.svg', alt: 'Interswitch icon' },
                    { src: '/assets/icons/dlocal.svg', alt: 'Dlocal icon' },
                ]}
            />

                {/* product listing with  tagline, heading, description and grid-col-2 which is conditionally pass*/}
                <div className='bg-[#f4f6f8]'>
                <UseCasesSection
                    tagline='Products'
                    heading='Build with products that enable easy payment collection'
                    description='Learn how our suite of products can help your business collect bank payments efficiently'
                    // check the props definition: default is 3 cols
                    desktopCols={2} // conditionally grid-col-2; it could be 3 0r 4
                    bgColor='#f4f6f8'
                    cards={products}
                />
            {/* gray background: #f4f6f8 for product listing and image */}
                <div className="container max-w-5xl mx-auto flex flex-col items-center justify-center">

                <Image src="/assets/image/use-cases/remittance-products.svg" alt="lending product image" width={800} height={800} className="object-fill md:-mb-8" />
                </div>

            </div>

            {/* CTA  */}

        </>
    )
}
