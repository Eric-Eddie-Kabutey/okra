import { ApiConnect } from "@/components/shared/api-connect";
import { Hero } from "@/components/shared/hero";
import { HowItWorks } from "@/components/shared/how-it-works";
import { ProductListingShaped } from "@/components/shared/product-list-shaped";
import { UseCasesSection } from "@/components/shared/use-cases";
import { identityApiConnect } from "@/lib/data/api-connect-code";
import { howItWorksData } from "@/lib/data/how-it-works";
import { identityProductListWithoutHeading } from "@/lib/data/products/identity/data";
import { transProductDetails } from "@/lib/data/products/trans/data";
import { cardsData } from "@/lib/data/use-case-data";

export default function IdentityPage() {
    return (
        <>
             <Hero                 
                        iconUrl="/assets/icons/auth/identity/identity.svg"
                        tagline="Identity"
                        title="Verify your customers, reduce fraud"
                        description="Enhance your KYC process by validating names, BVNs, phone numbers, addresses, and more."
                        buttonText="Contact Sales"
                        mainImageUrl="/assets/image/auth/identity/product-identity.webp"                
                        trustedLogos={[
                            { src: "/assets/icons/auth/identity/trove.svg", alt: "Trevo icon" },
                            { src: "/assets/icons/auth/identity/palm-credit.svg", alt: "Palm Credit icon" },
                            { src: "/assets/icons/auth/identity/glover.svg", alt: "Glover icon" },
                            ]}
                        />

                        {/* use cases */}
                        <UseCasesSection                
                            cards={identityProductListWithoutHeading}
            />
            
            {/* how it works section The fastest way to get real-time balance information */}            
                        <HowItWorks
                            tagline="How It Works"
                            heading={
                              <>
                                The fastest way to get
                                <br />
                                accurate transaction data
                              </>
                            }
                            items={howItWorksData}
                            autoDelay={5000} // 5 seconds
            />
            
            <ApiConnect
                tagline="Identity Response"
                title="Instantly authenticate your customer and retrieve a full identity profile"
                description="Using Identity, you can access a user's phone number, email address, mailing address, and many more data points. This can be used for pre-filling account information, as well as for verifying with a trusted source that information submitted by the customer is accurate."
                buttonLabel="View API docs"
                code={identityApiConnect}
            />

            {/* use cases */}
            <UseCasesSection
                            tagline="USE CASES"
                            heading="What can you build with Okra Identity?"
                            cards={cardsData}
            />
            
            {/* product list with a shaped card */}             
            <ProductListingShaped
                tagline="Related Products"
                title={["Extend what you can build with Okra’s", "Identity API"]}
                products={transProductDetails}
              />                                    
        </>
 )
    
}