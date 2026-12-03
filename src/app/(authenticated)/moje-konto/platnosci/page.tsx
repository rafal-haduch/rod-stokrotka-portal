import { SEO } from '@/config/seo';

import { getUserSession } from '@/shared/lib/next-auth/get-user-session';

import MyPaymentsSection from '@/app/(authenticated)/moje-konto/platnosci/_components/payments-section';

export const metadata = SEO.MY_PAYMENTS;

export default async function MyPaymentsPage() {
    const user = await getUserSession();

    //TODO: fetch data

    return <MyPaymentsSection />;
}
