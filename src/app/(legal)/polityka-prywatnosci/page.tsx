import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';
import PrivacyPolicySection from '@/app/(legal)/polityka-prywatnosci/_components/privacy-policy-section';

export const metadata = SEO.PRIVACY_POLICY;

export default function PrivacyPolicyPage() {
    return (
        <>
            <h1>Polityka Prywatności</h1>
            <DecorativeLine variant="forHeading" />
            <PrivacyPolicySection />
        </>
    );
}
