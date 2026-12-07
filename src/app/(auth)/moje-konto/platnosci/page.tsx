import { SEO } from '@/config/seo';

import { getUserSession } from '@/lib/next-auth/get-user-session';

import MyPaymentsSection from '@/app/(auth)/moje-konto/platnosci/_components/payments-section';

export const metadata = SEO.MY_PAYMENTS;

export default async function MyPaymentsPage() {
    const user = await getUserSession();

    //TODO: fetch data

    return <MyPaymentsSection />;
}
