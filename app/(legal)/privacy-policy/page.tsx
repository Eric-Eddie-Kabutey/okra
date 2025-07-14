import { LegalPage } from "@/components/legal/legal-page";
import { privacyPolicyData } from "@/lib/data/legal/data";


export default function PrivacyPolicyPage() {
    return (<>
        <LegalPage pageData={privacyPolicyData} />    
    </>)
}