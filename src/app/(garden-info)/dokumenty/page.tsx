import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import GoverningAndGardenDocumentsSection from '@/app/(garden-info)/dokumenty/_components/governing-and-garden-documentss-section';
import DocumentTemplatesAndAgreementsSection from '@/app/(garden-info)/dokumenty/_components/document-templates-and-agreements-section';
import ProtocolsSection from '@/app/(garden-info)/dokumenty/_components/protocols-section';

export const metadata = SEO.DOCUMENTS;

export default function DocumentsPage() {
    return (
        <>
            <h1>Dokumenty</h1>
            <DecorativeLine variant="forHeading" />
            <GoverningAndGardenDocumentsSection />
            <DecorativeLine variant="forContent" />
            <DocumentTemplatesAndAgreementsSection />
            <DecorativeLine variant="forContent" />
            <ProtocolsSection />
        </>
    );
}
