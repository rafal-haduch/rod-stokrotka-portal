import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import AnnualFeesTypesTable from '@/app/(garden-info)/oplaty/_components/annual-fees-types-table';

export default function AnnualFeesTypesSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.between} aria-labelledby="fees-types-title">
            <AnimateOnView className="h2-animate">
                <h2 id="fees-types-title">Rodzaje opłat rocznych</h2>
            </AnimateOnView>
            <AnnualFeesTypesTable />
        </PageSection>
    );
}
