import { notFound } from 'next/navigation';

import { SEO } from '@/config/seo';

import { requireSession } from '@/server/authorization/require-session';

import { getUserProfile } from '@/features/user/domain/queries/get-user-profile-query';

import MyAccountSection from '@/app/(auth)/moje-konto/_components/my-account-section';

export const metadata = SEO.MY_ACCOUNT;

export default async function MyAccountPage() {
    const session = await requireSession();
    const userProfile = await getUserProfile(session.id);

    if (!userProfile) notFound();

    return <MyAccountSection name={userProfile.name} role={userProfile.role} />;
}
