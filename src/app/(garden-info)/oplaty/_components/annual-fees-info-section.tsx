import Link from 'next/link';

import { ROUTES } from '@/config/routes';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import { INFORMATIONS_PAGE_SECTIONS } from '@/app/(garden-info)/informacje/page';

export default function FeesInfoSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.first} aria-labelledby="annual-fees-info-title">
            <AnimateOnView className="h2-animate">
                <h2 id="annual-fees-info-title">Informacje o opłatach rocznych</h2>
            </AnimateOnView>
            <p className="mb-6 text-left sm:text-center">
                Termin uiszczenia opłat rocznych za użytkowanie działki upływa{' '}
                <span className="font-semibold underline">30 czerwca</span> każdego roku. Uprzejmie
                prosimy o przestrzeganie go.
                <br />
                <span className="font-bold text-red-500">
                    Notoryczne opóźnienia mogą skutkować naliczaniem odsetek zgodnie z regulaminem
                    ogrodu!
                </span>
            </p>
            <p className="text-left sm:text-center">
                Zachęcamy do dokonywania wpłat przelewem bankowym – to najszybszy i najwygodniejszy
                sposób rozliczenia należności.
                <br />W przypadku płatności gotówką, dyżury skarbnika znajdą Państwo na stronie{' '}
                <Link
                    href={`${ROUTES.INFORMATIONS.path}#${INFORMATIONS_PAGE_SECTIONS.treasurersDuties}`}
                    className="link-context"
                >
                    {ROUTES.INFORMATIONS.label}
                </Link>
                .
            </p>
        </PageSection>
    );
}
