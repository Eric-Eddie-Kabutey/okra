import { ApiCoverage } from "@/components/api-coverage";
import { BuildFaster } from "@/components/build-faster";
import { CoreProducts } from "@/components/core-product";
import { Cta } from "@/components/cta";
import { HowOkraPowersBusiness } from "@/components/how-okra-powers-business";
import { Hero } from "@/components/product/hero";
import { TrustedBySection } from "@/components/shared/trusted-by-icons";
import { trustedByIcons } from "@/lib/data";

export default function Home() {  
  return (
    <section className="bg-gray-50"> 
      <Hero 
         title={
          <>
            The fastest way to             
            access financial data.
          </>
        }
        description="Access financial information from banks and more—with one API—to build financial products."
        buttonText="Contact sales"
        mainImageUrl="/assets/image/hero/homepage-hero-dash.svg"
        phoneImageUrl="/assets/image/paga-widget.svg"        
      />   
      
      {/* trusted by logos  */}
      <div className="container max-w-5xl mx-auto px-4">
        <TrustedBySection logos={trustedByIcons} />
      </div>

      <CoreProducts />

      <HowOkraPowersBusiness />

      {/* <ApiConnect /> */}

      <ApiCoverage />

      <BuildFaster />

      <Cta />
    </section>
  );
}
