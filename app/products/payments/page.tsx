import { ApiConnect } from "@/components/shared/api-connect";
import { Hero } from "@/components/shared/hero";
import { HowItWorks } from "@/components/shared/how-it-works";
import { ProductListingShaped } from "@/components/shared/product-list-shaped";
import { UseCasesSection } from "@/components/shared/use-cases";
import {  paymentsApiConnect } from "@/lib/data/api-connect-code";
import { howItWorksData } from "@/lib/data/how-it-works";
import {
    paymentsProductDetails,
    paymentsProductListWithoutHeading,
    paymentsRelatedProductsData
} from "@/lib/data/payments/data";

export default function PaymentsPage() {
    return (
        <>
             <Hero                 
                        iconUrl="/assets/icons/auth/payments/payments.svg"
                tagline="payments"
                beta="BETA"
                        title="Collect bank payments efficiently"
                        description="Set up bank to bank payments through a flow designed with user experience and security in mind"
                        buttonText="Contact Sales"
                        mainImageUrl="/assets/image/auth/payments/product-payments.webp"                
                        trustedLogos={[
                            { src: "/assets/icons/auth/payments/interswitch.svg", alt: "Interswitch icon" },
                            { src: "/assets/icons/auth/payments/money-minutes.svg", alt: "Money-minutes Credit icon" },
                            { src: "/assets/icons/auth/payments/lendme.svg", alt: "Lendme icon" },
                            ]}
                        />

                        {/* use cases */}
                        <UseCasesSection                
                            cards={paymentsProductListWithoutHeading}
            />
            
            {/* how it works section The fastest way to get real-time balance information */}                    
                        <HowItWorks
                            tagline="How It Works"
                            heading={
                              <>
                                The fastest way to verify user
                                <br />
                                income
                              </>
                            }
                            items={howItWorksData}
                            autoDelay={5000} // 5 seconds
            />
            
            <ApiConnect
                tagline="Payments Response"
                title="Build a custom payments experience"
                description="Enable bank payments through the Okra dashboard or via the API and benefit from payment optionality and flexibility across all channels."
                buttonLabel="View API docs"
                code={paymentsApiConnect}
            />

            {/* use cases */}
            <UseCasesSection
                            tagline="USE CASES"
                            heading="What can you build with Okra Payments?"
                            cards={paymentsProductDetails}
            />
            
            {/* product list with a shaped card */}             
            <ProductListingShaped
                tagline="Related Products"
                title={["Extend what you can build with Okra’s", "Payments API"]}
                products={paymentsRelatedProductsData}
              />                                    
        </>
 )
    
}