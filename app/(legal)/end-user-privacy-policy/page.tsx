import { LegalPage } from "@/components/legal/legal-page";
import { endUserPrivacyPolicyData } from "@/lib/data/legal/data";

export default function EndUserPrivacyPolicyPage() {
    return (<>
        <LegalPage pageData={endUserPrivacyPolicyData} />
    </>)
}