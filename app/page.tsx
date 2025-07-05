import { ApiConnect } from "@/components/api-connect";
import { ApiCoverage } from "@/components/api-coverage";
import { BuildFaster } from "@/components/build-faster";
import { Cta } from "@/components/cta";
import { ExploreProductsSection } from "@/components/explore-products-section";
import { HowOkraPowersBusiness } from "@/components/how-okra-powers-business";
import { HeroSection } from "@/components/shared/hero-section";
import { trustedByIcons } from "@/lib/data";

export default function Home() {  
  return (
    <section className="bg-gray-50"> 
      <HeroSection
        title={
          <>
            The fastest way to 
            <br />
            access financial data.
          </>
        }
        description="Access financial information from banks and more—with one API—to build financial products."
        buttonText="Contact sales"
        mainImageUrl="/assets/image/hero/homepage-hero-dash.svg"
        phoneImageUrl="/assets/image/hero/dlocal-widget.svg"
        trustedLogos={trustedByIcons}
      />

      <ExploreProductsSection /> 

      <HowOkraPowersBusiness />

      <ApiConnect />

      <ApiCoverage />

      <BuildFaster />

      <Cta />
    </section>
  );
}
