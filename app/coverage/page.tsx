import { BankListing } from '@/components/bank-listing'
import { PageHero } from '@/components/shared/page-hero'
import { bankListing } from '@/lib/data/coverage/data'

export default function CoveragePage() {
    return (
        <>
            {/* product page hero */}
            <PageHero
                heading='One platform with complete coverage across Africa'
                description='Our expansive coverage across a variety of banks, different connection routes, and account categories enhances the execution of financial activities for companies and their customers.'                              
            />

            {/* Bank listing */}
            <BankListing banks={bankListing} />
            
        </>
    )
}
