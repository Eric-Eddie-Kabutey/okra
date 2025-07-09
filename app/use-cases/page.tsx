import { PageHero } from '@/components/shared/page-hero'
import { ProductListingShaped } from '@/components/shared/product-list-shaped'
import { productsList } from '@/lib/data/products/products'

export default function UseCasesPage() {
    return (
        <>
            {/* product page hero */}
            <PageHero
                heading='Financial tools for all use cases'
                description='Our range of open finance tools empower different industries in the financial sector.'
                contactSalesHref='Get in touch'              
            />

            {/* products list */}
            <ProductListingShaped
                tagline='Featured Products'
                title={['', '']}
                products={productsList}
            />
        </>
    )
}
