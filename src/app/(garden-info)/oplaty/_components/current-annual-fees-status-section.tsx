import CurrentAnnualFeeStatusTable from '@/app/(garden-info)/oplaty/_components/current-annual-fees-status-table';
import AnimateOnView from '@/components/layout/animated-h2';
import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';

export default function CurrentAnnualFeesStatusSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.between} aria-labelledby="">
            <AnimateOnView className="h2-animte">
                <h2>Status płatności za 2026 rok</h2>
            </AnimateOnView>
            <CurrentAnnualFeeStatusTable />
            <p className="text-foreground-muted mx-auto mb-6 max-w-xl text-left sm:text-center">
                *Tabela za dany rok pojawia się na stronie po upływie terminu uiszczania opłat i
                będzie widoczna do końca roku kalendarzowego. Przedstawia anonimowy status
                uiszczonych opłat za działki w ROD Stokrotka. Dane służą wyłącznie celom wewnętrznej
                ewidencji.
            </p>
        </PageSection>
    );
}
