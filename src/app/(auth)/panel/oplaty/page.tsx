import { SEO } from '@/config/seo';

import { getAnnualFeesDetailsList } from '@/features/annual-fees/server/queries/get-annual-fees-details-list';
import { getplotsWhichFeeCanBeAssigned } from '@/features/annual-fees/server/queries/get-plots-which-fee-can-be-assigned';

import AnnualFeesTableSection from '@/app/(auth)/panel/oplaty/_components/annual-fees-table-section';
import { requireSessionOrThrow } from '@/server/authorization/require-session';

export const metadata = SEO.PANEL_FEES;

export default async function AnnualFeesPanelPage() {
    const session = requireSessionOrThrow();

    const feeDetailsList = await getAnnualFeesDetailsList();
    const plotsWhichFeeCanBeAssigned = await getplotsWhichFeeCanBeAssigned();

    return (
        <AnnualFeesTableSection
            feeDetailsList={feeDetailsList}
            plotsWhichFeeCanBeAssigned={plotsWhichFeeCanBeAssigned}
        />
    );
}
