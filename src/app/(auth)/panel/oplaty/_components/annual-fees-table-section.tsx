import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import DecorativeLine from '@/components/layout/decorative-line';

import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

import AnnualFeesPanelView from '@/features/annual-fees/ui/annual-fees-panel/annual-fees-panel-view';
import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';

interface AnnualFeesTableSectionProps {
    feeDetailsList: AnnualFeeDetails[];
    plotsWhichFeeCanBeAssigned: PlotMinimalReference[];
}

export default function AnnualFeesTableSection({
    feeDetailsList,
    plotsWhichFeeCanBeAssigned,
}: AnnualFeesTableSectionProps) {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="fees-table-title">
            <h1 id="fees-table-title" className="h2">
                Tabela opłat rocznych
            </h1>
            <DecorativeLine variant="forHeading" />

            <AnnualFeesPanelView
                annualFeeDetailsList={feeDetailsList}
                plotsWhichFeeCanBeAssigned={plotsWhichFeeCanBeAssigned}
            />
        </PageSection>
    );
}
