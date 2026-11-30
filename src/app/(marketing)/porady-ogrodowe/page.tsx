import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import RecommendedWebsitesSection from '@/app/(marketing)/porady-ogrodowe/_components/recommended-websites-section';
import RecommendedArticlesSection from '@/app/(marketing)/porady-ogrodowe/_components/recommended-articles-section';

export const metadata = SEO.GARDENING_GUIDE;

export default function GardeningGuidePage() {
    return (
        <>
            <header>
                <h1>Porady Ogrodowe</h1>
                <DecorativeLine variant="forHeading" />
                <p className="h2">Porady, wskazówki i inspiracje dla ogrodu</p>
            </header>
            <RecommendedWebsitesSection />
            <DecorativeLine variant="forContent" />
            <RecommendedArticlesSection />
        </>
    );
}
