import Link from 'next/link';

import { ROUTES } from '@/config/routes';

import SectionForInformation from '@/app/(garden-info)/informacje/_components/section-for-information';

export default function GardenEntranceInfoSection() {
    return (
        <SectionForInformation ariaLabelledBy="garden-entrance-title">
            <h2 id="garden-entrance-title" className="h3">
                Wjazd na teren ogrodu
            </h2>
            <p>
                Aktualne postanowienie zezwala na wjazd pojazdem na teren naszych ogrodów. Prosimy
                jednak o ograniczenie prędkości (max 15 km/h) oraz unikanie wjazdu w okresach
                intensywnych opadów. Zalecamy wjazd na górne działki od strony obwodnicy, aby
                rozłożyć ruch. Szanujmy nasze wspólne dobro - w przeciwnym razie, wjazd na teren
                ogrodu może zostać ponownie ograniczony. W takim przypadku, lub przy innych
                utrudnieniach wymagających zamknięcia bram wjazdowych, pojawi się odpowiedni wpis na
                stronie{' '}
                <Link href={ROUTES.ANNOUNCEMENTS.path} className="link-context">
                    {ROUTES.ANNOUNCEMENTS.label}
                </Link>{' '}
                oraz informacja na grupie WhatsApp.
            </p>
        </SectionForInformation>
    );
}
