import { ApiConnect } from "@/components/shared/api-connect";
import { Hero } from "@/components/shared/hero";
import { HowItWorks } from "@/components/shared/how-it-works";
import { ProductListingShaped } from "@/components/shared/product-list-shaped";
import { UseCasesSection } from "@/components/shared/use-cases";
import { transactionApiCode } from "@/lib/data/api-connect-code";
import { howItWorksData } from "@/lib/data/how-it-works";
import { transProductDetails, transProductListWithoutHeading } from "@/lib/data/products/trans/data";
import { cardsData } from "@/lib/data/use-case-data";

export default function TransactionsPage() {
    return (
        <>
             <Hero                 
                        iconUrl="/assets/icons/auth/trans/transactions.svg"
                        tagline="Transactions"
                        title="Get real-time balance information"
                        description="Instantly check the account balance, so you can increase the conversion rate and make a better risk decision."
                        buttonText="Contact Sales"
                        mainImageUrl="/assets/image/auth/trans/product-transactions.webp"                
                        trustedLogos={[
                            { src: "/assets/icons/auth/trans/bento.svg", alt: "Bento icon" },
                            { src: "/assets/icons/auth/trans/autochek.svg", alt: "Auto Chek icon" },
                            { src: "/assets/icons/auth/trans/credpal.svg", alt: "Credpal icon" },
                            ]}
                        />

                        {/* use cases */}
                        <UseCasesSection                
                            cards={transProductListWithoutHeading}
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
                tagline="Transactions Response"
                title="Request transaction data from specific timeframes, institutions, and accounts."
                description="With the Okra widget, you can pull up to 24 months of historical and transactional statements across all banks in Nigeria, in real-time. You can do this programmatically via our API to automate time-consuming statement reviews."
                buttonLabel="View API docs"
                code={transactionApiCode}
            />

            {/* use cases */}
            <UseCasesSection
                            tagline="USE CASES"
                            heading="Extend what you can build with Okra’s Transactions API"
                            cards={cardsData}
            />
            
            {/* product list with a shaped card */}
            <ProductListingShaped
                tagline="Related Products"
                title={["What can you build with Okra Transactions?", ""]}
                products={transProductDetails}
              />
            
            
            
        </>
 )
    
}