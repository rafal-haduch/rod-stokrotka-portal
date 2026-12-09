import { notFound } from 'next/navigation';

import { SEO } from '@/config/seo';

import { getUserProfile } from '@/features/user/server/queries/get-user-profile';

import UserProfileSection from '@/app/(auth)/moje-konto/_components/user-profile-section';

export const metadata = SEO.MY_ACCOUNT;

export default async function MyAccountPage() {
    const userProfile = await getUserProfile();

    if (!userProfile) notFound();

    return (
        <UserProfileSection
            firstName={userProfile.firstName}
            lastName={userProfile.lastName}
            role={userProfile.role}
            plots={[
                ...userProfile.leasePlots.map((plot) => plot.number),
                ...userProfile.jointlyUsedPlots.map((plot) => plot.number),
            ]}
            createdAt={userProfile.createdAt}
            memberSince={userProfile.memberSince}
        />
    );
}
