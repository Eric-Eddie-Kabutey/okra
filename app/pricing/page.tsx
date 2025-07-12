import { FaqSectionDemo } from "@/components/pricing/faq";
import { PricingSectionDemo } from "@/components/pricing/here";
import { ProductsPageDemo } from "@/components/pricing/product";

export default function PricingPage() {
    return (<>
        {/* pricing hero with tabs to navigate to different prices */}
        <PricingSectionDemo />
        {/* <PricingSectionDemo /> */}
        <ProductsPageDemo />
        {/* FAQ section with an accordion for most recent asked questions */}
        <FaqSectionDemo />
    </>)
}