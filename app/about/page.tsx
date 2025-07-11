import  AboutHero  from "@/components/about/about-hero";
import { OurMission } from "@/components/about/our-mission";
import { OurTeam } from "@/components/about/our-team";
import { WhatWeDo } from "@/components/about/what-we-do";
import { ParallaxImage } from "@/components/about/parallex-image";
import  Stats  from "@/components/about/stats";

import { ourTeamData } from "@/lib/data/our-team-data";
import { missionParagraphs } from "@/lib/data/our-mission-data";
import { RecentPressDemo } from "@/components/about/highlight";
import { ComplianceSectionDemo } from "@/components/about/award";
import { UseCasesSection } from "@/components/shared/use-cases";
import { aboutProducts } from "@/lib/data/about-data";

export default function AboutPage() {
    return (<>
        {/* About hero */}
        <AboutHero
       
      />
        
        {/* background imag with effect as page is scrolled up and down */}
        <ParallaxImage />

        {/* stats section showing stats */}
      <Stats />

      {/* our mission */}
      <OurMission
    tagline="Our Mission"
    heading="Digitizing financial services for Africa."
    paragraphs={missionParagraphs}
    link={{ label: 'Explore products', href: '/products' }}
    // No `svgDecoration` prop is passed, so it will use the default.
  />

      {/* what we do  */}
      <WhatWeDo
    tagline="WHAT WE DO"
    heading={
      <>
        Connect 1 billion Africans to
        <br />
        the global economy.
      </>
    }
    description="We make it super easy for people to securely connect their financial accounts to the business apps and services they choose. Our developer-friendly infrastructure supports over 100 financial institutions so the over 500 digital financial services built on Okra can be accessible to everyone."
    // No other props are needed, as it will use the defaults.
  />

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
      
      {/* list of recent high lights */}
      <RecentPressDemo />

      {/* award section showing some of the awards receive */}
      <ComplianceSectionDemo />

      {/* list listings */}      
      <UseCasesSection cards={aboutProducts} />
  </>)
}