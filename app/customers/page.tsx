import { CustomersHeroDemo } from "@/components/customers/hero-section";
import { CustomerImpactDemo } from "../../components/customers/customer-impact";
import { FeaturedStoryDemo } from "../../components/customers/features";

export default function CustomersPage() {
    return (<>
        {/* hero section with floating SVG on the left  */}
        <CustomersHeroDemo />

        {/* feature section: Image and text area */}
        <FeaturedStoryDemo />

        {/* customer impact */}
        <CustomerImpactDemo />
    
    </>)
}