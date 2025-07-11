
import { LibrariesSdkSectionDemo } from '@/components/about/library-and-sdk'
import { HeroSection } from '@/components/shared/HeroSection'
import { ProductCardShaded } from '@/components/shared/product-card-shaded'
import { UseCasesSection } from '@/components/shared/use-cases'
import { Showcase } from '@/components/show-case'
import { featuresData } from '@/lib/data/developers/data'
import { resources } from '@/lib/data/developers/resourse'

export default function DevelopersPage() {
	return (
		<>
            {/* hero section */}
             <HeroSection
                tagline="DEVELOPERS"
                title={
                  <>
                    Build amazing open
                    <br />
                    finance experiences
                    <br />
                    with great APIs
                  </>
                }
                primaryLink={{ label: 'View docs', href: '/docs' }}
                secondaryLink={{ label: 'See API reference', href: '/reference' }}
                backgroundColor="bg-slate-100"
                imageUrl="/assets/image/developers/developers-hero.svg"
                imageOffset={{
                  marginBottom: '-8rem', // Pushes the image up
                  marginRight: '0rem',  // Pushes the image to the left
                }}        
              />

			{/* showcase area */}
			<Showcase
				heading={['Build awesome products with our APIs', '']}
				description='Our concise, well-documented APIs enable developers to build the seemingly impossible, from a simple personal project to a robust product that will onboard customers in seconds and securely access account information.'
				features={featuresData}
				url='/demo'
				figureImageUrl='/assets/image/developers/developers-build-img.svg'
			/>
			{/* product listing card -- shaped */}
			<ProductCardShaded
				tagline='use cases'
				heading={['Build smart products for every industry', '']}
				description="What can you build with Okra? Here's a list of use cases our APIs can help you build"
				// data to receive as props is optional
      />
      
      {/* Libraries and SDKs */}
      <LibrariesSdkSectionDemo /> 

      {/* communities */}

      <UseCasesSection
        tagline='resources'
        heading='We are here to help'
        description="Find answer, help,ful tips, guides, and tutorials on how to plug and play with Okra's Unified API."
        cards={resources} />
		</>
	)
}
