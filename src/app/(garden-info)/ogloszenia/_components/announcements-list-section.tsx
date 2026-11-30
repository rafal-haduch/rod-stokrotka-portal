import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import WorkInProgress from '@/components/layout/work-in-progress';

export default function AnnouncementsListSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="annoucements-list-title">
            <h2 id="annoucements-list-title" className="sr-only">
                Lista ogłoszeń
            </h2>

            <WorkInProgress />
        </PageSection>
    );
}
