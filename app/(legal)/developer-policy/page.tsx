import { LegalPage } from "@/components/legal/legal-page";
import { developerPolicyData } from "@/lib/data/legal/data";

export default function DeveloperPolicyPage() {
    return (<>        
        {/* developer policy  */}
        <LegalPage pageData={developerPolicyData} />        
    </>)
}