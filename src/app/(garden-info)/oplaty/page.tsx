import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import FeesInfoSection from '@/app/(garden-info)/oplaty/_components/annual-fees-info-section';
import AnnualFeesTypesSection from '@/app/(garden-info)/oplaty/_components/annual-fees-types-section';
import CurrentAnnualFeesSection from '@/app/(garden-info)/oplaty/_components/current-annual-fees-section';
import OutstandingAnnualFees from '@/app/(garden-info)/oplaty/_components/outstanding-annual-fees';
import PaymentDetailsSection from '@/app/(garden-info)/oplaty/_components/payment-details-section';
import CurrentAnnualFeesStatusSection from '@/app/(garden-info)/oplaty/_components/current-annual-fees-status-section';

export const metadata = SEO.FEES;

export default function FeesPage() {
    return (
        <>
            <h1>Opłaty</h1>
            <DecorativeLine variant="forHeading" />
            <FeesInfoSection />
            <DecorativeLine variant="forContent" />
            <PaymentDetailsSection />
            <DecorativeLine variant="forContent" />
            <AnnualFeesTypesSection />
            <DecorativeLine variant="forContent" />
            <CurrentAnnualFeesSection />
            <DecorativeLine variant="forContent" />
            <CurrentAnnualFeesStatusSection />
            <DecorativeLine variant="forContent" />
            <OutstandingAnnualFees />
        </>
    );
}
