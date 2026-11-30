import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';
import TreasurersDutiesInfoSection from '@/app/(garden-info)/informacje/_components/treasurers-duties-info-section';
import WhatsAppGroupInfoSection from '@/app/(garden-info)/informacje/_components/whats-app-group-info-section';
import WasteScheduleInfoSection from '@/app/(garden-info)/informacje/_components/waste-schedule-info-section';
import ContactInfoSection from '@/app/(garden-info)/informacje/_components/contact-article';
import GeneralMeetingInfoSection from '@/app/(garden-info)/informacje/_components/general-meeting-info-section';
import GardenEntranceInfoSection from '@/app/(garden-info)/informacje/_components/garden-entrance-info-section';
import GardenPhotosInfoSection from '@/app/(garden-info)/informacje/_components/garden-photos-info-section';

export const INFORMATIONS_PAGE_SECTIONS = {
    treasurersDuties: 'treasurers-duties',
} as const;

export const metadata = SEO.INFORMATIONS;

export default function InformationsPage() {
    return (
        <>
            <header>
                <h1>Informacje</h1>
                <DecorativeLine variant="forHeading" />
                <p className="h2 mb-20">Najważniejsze informacje organizacyjne</p>
            </header>
            <TreasurersDutiesInfoSection />
            <DecorativeLine variant="forContent" />
            <WasteScheduleInfoSection />
            <DecorativeLine variant="forContent" />
            <WhatsAppGroupInfoSection />
            <DecorativeLine variant="forContent" />
            <ContactInfoSection />
            <DecorativeLine variant="forContent" />
            <GeneralMeetingInfoSection />
            <DecorativeLine variant="forContent" />
            <GardenEntranceInfoSection />
            <DecorativeLine variant="forContent" />
            <GardenPhotosInfoSection />
        </>
    );
}
