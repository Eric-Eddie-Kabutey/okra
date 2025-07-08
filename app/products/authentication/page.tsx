import { ApiConnect } from "@/components/shared/api-connect";
import { Hero } from "@/components/shared/hero";
import { HowItWorks } from "@/components/shared/how-it-works";
import { UseCasesSection } from "@/components/shared/use-cases";
import { authApiConnects } from "@/lib/data/api-connect-code";
import { howItWorksData } from "@/lib/data/how-it-works";
import { cardsData, cardsDataWithoutHeading } from "@/lib/data/use-case-data";

export default function AuthenticationPage() {
    return (
        <>            
            <Hero                 
            iconUrl="/assets/icons/auth/authentication-small.svg"
            tagline="Authentication"
            title="Verify financial credentials"
            description="Validate your customers’ financial information with the internet, mobile, or USSD channels in real-time."
            buttonText="Contact Sales"
            mainImageUrl="/assets/image/auth/product-auth.webp"                
            trustedLogos={[
                { src: "/assets/icons/auth/indicina.svg", alt: "Indicina auth icon" },
                { src: "/assets/icons/auth/lendigo.svg", alt: "Lendigo icon" },
                { src: "/assets/icons/auth/kippa.svg", alt: "Kippa icon" },
                ]}
            />

            {/* use cases */}
            <UseCasesSection                
                cards={cardsDataWithoutHeading}
            />
            
            {/* how it works section */}
            <HowItWorks
                tagline="How It Works"
                heading={
                  <>
                    The fastest way to
                    <br />
                    authenticate your customers
                  </>
                }
                items={howItWorksData}
                autoDelay={5000} // 5 seconds
              />

            {/* auth api connect string */}

            <ApiConnect
    tagline="Authentication Response"
    title="Plug-and-play with one API"
    description="Using only a few lines of code, you can implement any one of our products in a matter of hours."
    buttonLabel="View API docs"
    code={authApiConnects}
  />

             {/* use cases */}
             <UseCasesSection
                tagline="Use Cases"
                heading="What can you build with Okra Authentication?"
                cards={cardsData}
              />

             {/* use cases */}
             <UseCasesSection
                tagline="RELATED PRODUCTS"
                heading="Extend what you can build with Okra’s Authentication API"
                cards={cardsData}
              />
        </>
    )
 }