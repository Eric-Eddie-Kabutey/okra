import { LegalPage } from "@/components/legal/legal-page";
import { cookiesPolicyData } from "@/lib/data/legal/data";

export default function CookiesPolicyPage() {
    return (<>
        <LegalPage pageData={cookiesPolicyData} />
    </>)
}