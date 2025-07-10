import { DemoShowcase } from "@/components/demo-showcase";
import { HeroSection } from "@/components/shared/HeroSection";
import { countriesData } from "@/lib/data/demo-country-list";

export default function DemoPage() {
    return (<>
        {/* hero section */}
        <HeroSection
                tagline="okra demo"
                title={
                  <>
                    Explore the Okra widget                    
                  </>
                }
            description="See how customers connect their financial accounts and make payments via the Okra widget."               
                backgroundColor="bg-slate-100"
                imageUrl="/assets/image/demo/demo-hero.svg"
                imageOffset={{
                  marginBottom: '-24rem', 
                  marginRight: '4rem', 
            }}
            imageSize={{
                width: 950,
                height: 700    
            }}
        />
        
        {/* demo country */}
        <DemoShowcase countries={countriesData} />
    </>)
}