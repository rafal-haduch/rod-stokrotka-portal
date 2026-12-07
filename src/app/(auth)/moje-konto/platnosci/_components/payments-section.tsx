import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import WorkInProgress from '@/components/layout/work-in-progress';

export default function MyPaymentsSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="my-payments-title">
            <h1 id="my-payments-title" className="h2">
                Moje płatności
            </h1>
            <WorkInProgress />
        </PageSection>
    );
}
