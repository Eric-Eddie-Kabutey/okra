import { PageHero } from '@/components/shared/page-hero'
import { ProductListingShaped } from '@/components/shared/product-list-shaped'
import { productsList } from '@/lib/data/products/products'

export default function ProductsPage() {
	return (
		<>
			{/* product page hero */}
			<PageHero
				heading='A complete suite of financial tools'
				description='Our range of open finance tools helps businesses digitize and launch financial services.'
				contactSalesHref='#contact'
				readDocsHref='#docs'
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
