import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import { annualFeeItems } from '@/content/types-of-fees';

export default function AnnualFeesTypesSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.between} aria-labelledby="fees-types-title">
            <AnimateOnView className="h2-animate">
                <h2 id="fees-types-title">Rodzaje opłat rocznych</h2>
            </AnimateOnView>
            <table className="table-border table-alternating-rows mx-auto mt-8 max-w-xl">
                <caption className="sr-only">
                    Rodzaje opłat obowiązujących członków stowarzyszenia
                </caption>
                <thead className="bg-table-background-brand-head">
                    <tr>
                        <th scope="col">Opłata</th>
                        <th scope="col">Kwota</th>
                    </tr>
                </thead>
                <tbody>
                    {annualFeeItems.map((item) => (
                        <tr key={item.label}>
                            <th scope="row">{item.label}</th>
                            <td>{item.amountDescription}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </PageSection>
    );
}
