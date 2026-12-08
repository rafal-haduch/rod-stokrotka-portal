import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import WorkInProgress from '@/components/layout/work-in-progress';

export default function DashboardSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="dashboard-title">
            <h1 id="dashboard-title" className="h2">
                Podsumowanie
            </h1>
            <WorkInProgress />
        </PageSection>
    );
}
