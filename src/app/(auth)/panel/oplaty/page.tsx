import AnnualFeesTableSection from '@/app/(auth)/panel/oplaty/_components/annual-fees-table-section';
import { getAnnualFeesDetailsList } from '@/features/annual-fees/server/queries/get-annual-fees-details-list';
import { getplotsWhichFeeCanBeAssigned } from '@/features/annual-fees/server/queries/get-plots-which-fee-can-be-assigned';

export default async function AnnualFeesPanelPage() {
    const feeDetailsList = await getAnnualFeesDetailsList();
    const plotsWhichFeeCanBeAssigned = await getplotsWhichFeeCanBeAssigned();

    return (
        <AnnualFeesTableSection
            feeDetailsList={feeDetailsList}
            plotsWhichFeeCanBeAssigned={plotsWhichFeeCanBeAssigned}
        />
    );
}
