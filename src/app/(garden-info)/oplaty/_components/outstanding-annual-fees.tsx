import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import NoArrears from '@/app/(garden-info)/oplaty/_components/no-outstanding-annual-fees';

export default function OutstandingAnnualFees() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.last} aria-labelledby="outstanding-annual-fees-title">
            <AnimateOnView className="h2-animate">
                <h2 id="outstanding-annual-fees-title">Zaległe opłaty za 2025 rok</h2>
            </AnimateOnView>
            <NoArrears />
        </PageSection>
    );
}
