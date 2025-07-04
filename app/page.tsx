import { HeroSection } from "@/components/shared/hero-section";
import { trustedByIcons } from "@/lib/data";

export default function Home() {  
  return (
    <section className="bg-gray-50"> 
      <HeroSection
        title={
          <>
            The fastest way to access
            <br />
            financial data.
          </>
        }
        description="Access financial information from banks and more—with one API—to build financial products."
        buttonText="Contact sales"
        mainImageUrl="/assets/image/hero/homepage-hero-dash.svg"
        phoneImageUrl="/assets/image/hero/dlocal-widget.svg"
        trustedLogos={trustedByIcons}
      />
    </section>
  );
}
