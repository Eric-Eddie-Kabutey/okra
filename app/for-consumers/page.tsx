import { ConsumersHero, ForConsumersIcon } from "@/components/for-consumers/hero";
import { PrivacyFeatureDemo } from "@/components/for-consumers/privacy";
import { StatsSectionDemo } from "@/components/for-consumers/stats";
import { UseCasesSection } from "@/components/shared/use-cases";
import { logoSetsData } from "@/lib/data/for-consumers/data";
import { productsList } from "@/lib/data/products/products";

export default function ForCustomersPage() {
    return (<>
        {/* hero section with text-area and a showcase ara */}
        <ConsumersHero 
                tagline="FOR CONSUMERS"
                icon={<ForConsumersIcon />}
                title={<>Access to financial<br/>services made secure</>}
                description="We make it easy for you and millions of people to securely connect your bank accounts to the apps and services you love."
                trustedByText="Trusted by:"
                logoSets={logoSetsData}
                heroImageUrl="/assets/image/for-consumers/for-consumers.svg"
            />

        {/* stats */}
        <StatsSectionDemo />

        {/* product listing using UseCases shared component, the component will receive a new props is never received; bg-color */}
        <UseCasesSection
            tagline="why okra?"
            heading="Swift, secure and connected financial system"
            description="Our success as a business and reputation depend on your privacy. That means we don't sell or transfer your data to a third party without your express permission."
            cards={productsList}
            bgColor="#009168"
        />

        {/* privacy  */}
        <PrivacyFeatureDemo />

        {/* product listing with a tagline, headings, and description */}
        <UseCasesSection
            tagline="security"
            heading="Security practices and policies to keep your data safe"
            description="To ensure that your account is secure, we carry out high-level security measures and follow standard procedures to keep your data safe."
            cards={productsList}            
        />

    </>)
}