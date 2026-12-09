import { SEO } from '@/config/seo';

import { getUserAccountDetailsList } from '@/features/user/server/queries/get-user-account-details';
import { getSortedAvailablePlots } from '@/features/plot/domain/queries/get-sorted-available-plots-query';

import UsersTableSection from '@/app/(auth)/panel/dzialkowcy/_components/users-table-section';

export const metadata = SEO.PANEL_USERS;

export default async function UsersPanelPage() {
    const [userTableRows, availablePlots] = await Promise.all([
        getUserAccountDetailsList(),
        getSortedAvailablePlots(),
    ]);

    const mappedUserTableRows = userTableRows.map((u) => ({
        ...u,
        createdAt: new Date(u.createdAt),
        lastLogin: u.lastLogin ? new Date(u.lastLogin) : null,
    }));

    return (
        <UsersTableSection
            userTableRows={mappedUserTableRows}
            plotOptions={availablePlots.plotOptions}
        />
    );
}
