import { protocols } from '@/content/documents';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import ListOfDocuments from '@/app/(garden-info)/dokumenty/_components/list-of-documents';

export default function ProtocolsSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.last} aria-labelledby="protocols-title">
            <AnimateOnView>
                <h2 id="protocols-title" className="text-center">
                    Protokoły
                </h2>
            </AnimateOnView>
            <ListOfDocuments documents={protocols} />
        </PageSection>
    );
}
