import ListOfDocuments from '@/app/(garden-info)/dokumenty/_components/list-of-documents';
import AnimateOnView from '@/components/layout/animated-h2';
import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import { documentTemplatesAndAgreements } from '@/content/documents';

export default function DocumentTemplatesAndAgreementsSection() {
    return (
        <PageSection
            {...PAGE_SECTION_PRESETS.between}
            aria-labelledby="document-templates-and-agreements-title"
        >
            <AnimateOnView>
                <h2 id="document-templates-and-agreements-title" className="text-center">
                    Wzory dokumentów i umowy
                </h2>
            </AnimateOnView>
            <ListOfDocuments documents={documentTemplatesAndAgreements} />
        </PageSection>
    );
}
