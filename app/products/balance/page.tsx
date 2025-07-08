import { ApiConnect } from "@/components/shared/api-connect";
import { Hero } from "@/components/shared/hero";
import { HowItWorks } from "@/components/shared/how-it-works";
import { ProductListingShaped } from "@/components/shared/product-list-shaped";
import { UseCasesSection } from "@/components/shared/use-cases";
import { balanceApiConnects } from "@/lib/data/api-connect-code";
import { howItWorksData } from "@/lib/data/how-it-works";
import { balanceProductListWithoutHeading, relatedProductsData } from "@/lib/data/products/balance/data";
import { cardsData } from "@/lib/data/use-case-data";

export default function BalancePage() {
    return (
        <>
             <Hero                 
                        iconUrl="/assets/icons/balance/balance.svg"
                        tagline="Balance"
                        title="Get real-time balance information"
                        description="Instantly check the account balance, so you can increase the conversion rate and make a better risk decision."
                        buttonText="Contact Sales"
                        mainImageUrl="/assets/image/balance/product-balance.webp"                
                        trustedLogos={[
                            { src: "/assets/icons/balance/aella.svg", alt: "Aella icon" },
                            { src: "/assets/icons/balance/carbon.svg", alt: "Carbon icon" },
                            { src: "/assets/icons/balance/fairmoney.svg", alt: "Fairmoney icon" },
                            ]}
                        />

                        {/* use cases */}
                        <UseCasesSection                
                            cards={balanceProductListWithoutHeading}
            />
            
            {/* how it works section The fastest way to get real-time balance information */}
                        <HowItWorks
                            tagline="How It Works"
                            heading={
                              <>
                                The fastest way to get real-
                                <br />
                                time balance information
                              </>
                            }
                            items={howItWorksData}
                            autoDelay={5000} // 5 seconds
            />
            
            <ApiConnect
                tagline="Balance Response"
                title="Fetch balance data, refresh balance from a connected account."
                description="With the Okra widget, you can fetch the available balance and refresh the balance at certain intervals in real-time. You can also automate the process via our balance endpoints, or using any SDK that suits your needs."
                buttonLabel="View API docs"
                code={balanceApiConnects}
            />
            
            {/* use cases */}
                         <UseCasesSection
                            tagline="RELATED PRODUCTS"
                            heading="Extend what you can build with Okra’s Authentication API"
                            cards={cardsData}
            />
            
            {/* product list with a shaped card */}
            <ProductListingShaped
                tagline="Related Products"
                title={["Extend what you can build with Okra's", "Authentication API"]}
                products={relatedProductsData}
              />
        </>
 )
    
}