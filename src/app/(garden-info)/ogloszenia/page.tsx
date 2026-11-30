import { SEO } from '@/config/seo';

import AnimateOnView from '@/components/layout/animated-h2';
import DecorativeLine from '@/components/layout/decorative-line';
import AnnouncementsListSection from '@/app/(garden-info)/ogloszenia/_components/announcements-list-section';

export const metadata = SEO.ANNOUNCEMENTS;

export default function AnnouncementsPage() {
    return (
        <>
            <header>
                <h1>Ogłoszenia</h1>
                <DecorativeLine variant="forHeading" />
                <AnimateOnView className="h2-animate">
                    <p className="h2">Publikowane są tutaj ogłoszenia od zarządu</p>
                </AnimateOnView>
            </header>
            <AnnouncementsListSection />
        </>
    );
}
