import { ApiConnect } from "@/components/shared/api-connect";
import { Hero } from "@/components/shared/hero";
import { HowItWorks } from "@/components/shared/how-it-works";
import { ProductListingShaped } from "@/components/shared/product-list-shaped";
import { UseCasesSection } from "@/components/shared/use-cases";
import { incomeApiConnect } from "@/lib/data/api-connect-code";
import { howItWorksData } from "@/lib/data/how-it-works";
import { incomeProductListWithoutHeading } from "@/lib/data/products/income/data";
import { transProductDetails } from "@/lib/data/products/trans/data";
import { cardsData } from "@/lib/data/use-case-data";

export default function IncomePage() {
    return (
        <>
             <Hero                 
                        iconUrl="/assets/icons/auth/income/income.svg"
                        tagline="Income"
                        title="Verify user income and employment data"
                        description="Review customer income history and future projections. Works for salaries from registered companies and unstructured income."
                        buttonText="Contact Sales"
                        mainImageUrl="/assets/image/auth/income/product-income.webp"                
                        trustedLogos={[
                            { src: "/assets/icons/auth/income/umba.svg", alt: "Umba icon" },
                            { src: "/assets/icons/auth/income/renmoney.svg", alt: "Renmoney Credit icon" },
                            { src: "/assets/icons/auth/income/blackcopper.svg", alt: "Blackcopper icon" },
                            ]}
                        />

                        {/* use cases */}
                        <UseCasesSection                
                            cards={incomeProductListWithoutHeading}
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
                tagline="Income Response"
                title="Retrieve a full income profile"
                description="Okra allows you to retrieve a full income profile for an individual across all banks in Nigeria —complementing your business’s KYC and hiring processes."
                buttonLabel="View API docs"
                code={incomeApiConnect}
            />

            {/* use cases */}
            <UseCasesSection
                            tagline="USE CASES"
                            heading="What can you build with Okra Income?"
                            cards={cardsData}
            />
            
            {/* product list with a shaped card */}             
            <ProductListingShaped
                tagline="Related Products"
                title={["Extend what you can build with Okra’s", "Income API"]}
                products={transProductDetails}
              />                                    
        </>
 )
    
}