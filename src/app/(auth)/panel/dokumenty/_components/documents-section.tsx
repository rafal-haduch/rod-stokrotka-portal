import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import { NotFoundContent } from '@/components/layout/not-found-content';

export default function DocumentsSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="documents-title">
            <h1 id="documents-title" className="h2">
                Dokumenty dla zarządu
            </h1>
            <NotFoundContent />
        </PageSection>
    );
}
