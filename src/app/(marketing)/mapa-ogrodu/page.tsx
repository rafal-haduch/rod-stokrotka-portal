import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import GardenMapSection from '@/app/(marketing)/mapa-ogrodu/_components/garden-map-section';

export const metadata = SEO.GARDEN_MAP;

export default function GardenMapPage() {
    return (
        <>
            <h1>Mapa Ogrodu</h1>
            <DecorativeLine variant="forHeading" />
            <GardenMapSection />
        </>
    );
}
