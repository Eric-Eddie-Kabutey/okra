import { LegalPage } from "@/components/legal/legal-page";
import { okraIMSPolicyData } from "@/lib/data/legal/data";

export default function OkraIMSPage() {
    return (<>
        <LegalPage pageData={okraIMSPolicyData} />       
    </>)
}