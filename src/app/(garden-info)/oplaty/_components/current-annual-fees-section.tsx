import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import CurrentAnnualFeesTable from '@/app/(garden-info)/oplaty/_components/current-annual-fees-table';

export default function CurrentAnnualFeesSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.between} aria-labelledby="annual-fees-title">
            <AnimateOnView className="h2-animate">
                <h2 id="annual-fees-title">Wykaz opłat rocznych na 2026 rok</h2>
                <p className="text-center sm:hidden">
                    Przesuń palcem w bok aby zobaczyć całą tabelkę.
                </p>
            </AnimateOnView>
            <CurrentAnnualFeesTable />
        </PageSection>
    );
}
