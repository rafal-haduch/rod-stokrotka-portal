import { SEO } from '@/config/seo';

import DocumentsSection from '@/app/(auth)/panel/dokumenty/_components/documents-section';

export const metadata = SEO.PANEL_DOCUMENTS;

export default async function CMSDocumentsPage() {
    return <DocumentsSection />;
}
