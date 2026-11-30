import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import GallerySection from '@/app/(marketing)/galeria/_components/gallery-section';

export const metadata = SEO.GALLERY;

export default function GalleryPage() {
    return (
        <>
            <h1>Galeria Ogrodu</h1>
            <DecorativeLine variant="forHeading" />
            <GallerySection />
        </>
    );
}
