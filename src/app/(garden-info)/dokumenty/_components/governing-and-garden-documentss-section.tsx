import { governingAndGardenDocuments } from '@/content/documents';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import ListOfDocuments from '@/app/(garden-info)/dokumenty/_components/list-of-documents';

export default function GoverningAndGardenDocumentsSection() {
    return (
        <PageSection
            {...PAGE_SECTION_PRESETS.first}
            aria-labelledby="governing-and-garden-documents-title"
        >
            <AnimateOnView>
                <h2 id="governing-and-garden-documents-title" className="text-center">
                    Regulacyjne i ogrodowe
                </h2>
            </AnimateOnView>
            <ListOfDocuments documents={governingAndGardenDocuments} />
        </PageSection>
    );
}
