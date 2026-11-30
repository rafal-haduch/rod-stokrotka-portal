import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import SignInSection from '@/app/(garden-info)/logowanie/_components/sign-in-section';
import SignInInfoSection from '@/app/(garden-info)/logowanie/_components/sign-in-info-section';

export const metadata = SEO.SIGN_IN;

export default function LoginPage() {
    return (
        <>
            <h1 className="sr-only">
                Logowanie do konta członka Stowarzyszenia Ogrodowego „Stokrotka” w Sanoku
            </h1>
            <SignInSection />
            <DecorativeLine variant="forContent" />
            <SignInInfoSection />
        </>
    );
}
