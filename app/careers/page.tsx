import { RecentPressSection } from "@/components/about/highlight";
import { resourcesData } from "@/lib/data/careers/data";

export default function CareersPage() {
    return (<>
        {/* careers here with a text-area and showcase area: decorated with video */}
        

        {/* our values */}

        {/* product listing */}

        {/* CTA referrals */}

        {/* meet people behind okra */}        
            <RecentPressSection
                tagline="resources"
                heading="Benefits and perks"
            description="At Okra we work smart and play hard. We provide a flexible and conducive work environment for individuals to deliver their best and reach their maximum potential." 
            decorated={true}
                items={resourcesData}
            />

        {/* our benefits */}

        {/* apply section rendered conditionally */}

    </>)
}