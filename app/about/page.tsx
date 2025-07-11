import  AboutHero  from "@/components/about/about-hero";
import { OurTeam } from "@/components/about/our-team";
import { ParallaxImage } from "@/components/about/parallex-image";
import  Stats  from "@/components/about/stats";
import { ourTeamData } from "@/lib/data/our-team-data";

export default function AboutPage() {
    return (<>
        {/* About hero */}
        <AboutHero
       
      />
        
        {/* background imag with effect as page is scrolled up and down */}
        <ParallaxImage />

        {/* stats section showing stats */}
      <Stats />

        {/* our team section  */}
        <OurTeam
            tagline="Our Team"
            heading="Join the team that makes the difference"
            description="We are a diverse team of talented and thoughtful individuals who are driven to push the boundaries of what is possible for our customers."
            ctaLink={{ label: 'Join us', href: '#' }}
            quote="Our mission is to help organizations of all sizes become better at what they do and recreate the world's most beloved brands."
            quoteAuthor="Fara Ashiru Jituboh"
            quoteRole="CEO/CTO Okra, Inc."
            members={ourTeamData}
          />
    </>)
    
}