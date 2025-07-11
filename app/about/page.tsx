import  AboutHero  from "@/components/about/about-hero";
import { ParallaxImage } from "@/components/about/parallex-image";
import  Stats  from "@/components/about/stats";

export default function AboutPage() {
    return (<>
        {/* About hero */}
        <AboutHero
       
      />
        
        {/* background imag with effect as page is scrolled up and down */}
        <ParallaxImage />

        {/* stats section showing stats */}
      <Stats />

        {/*  */}
    </>)
    
}