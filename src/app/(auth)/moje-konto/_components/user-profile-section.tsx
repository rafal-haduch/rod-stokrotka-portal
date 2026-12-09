import { UserRole } from '@prisma/client';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';

import UserProfileDetails from '@/features/user/ui/user-profile/user-profile-details';

interface UserProfileSectionProps {
    firstName: string;
    lastName: string;
    role: UserRole;
    plots: string[];
    createdAt: Date;
    memberSince: Date | null;
}

export default function UserProfileSection({
    firstName,
    lastName,
    role,
    plots,
    createdAt,
    memberSince,
}: UserProfileSectionProps) {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="my-account-heading">
            <h1 id="my-account-heading" className="h2">
                Moje konto
            </h1>
            <UserProfileDetails
                firstName={firstName}
                lastName={lastName}
                role={role}
                plots={plots}
                createdAt={createdAt}
                memberSince={memberSince}
            />
        </PageSection>
    );
}
