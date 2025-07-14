import { LegalPage } from "@/components/legal/legal-page";
import { endUserAgreementData } from "@/lib/data/legal/data";

export default function EndUserAgreementPolicyPage() {
    return (<>
        <LegalPage pageData={endUserAgreementData} />
    </>)
}