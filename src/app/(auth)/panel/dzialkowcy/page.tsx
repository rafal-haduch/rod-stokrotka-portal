import { SEO } from '@/config/seo';

import { getUserTableRows } from '@/features/user/server/queries/get-user-table-rows-query';
import { getSortedAvailablePlots } from '@/features/plot/domain/queries/get-sorted-available-plots-query';

import UsersTableSection from '@/app/(auth)/panel/dzialkowcy/_components/users-table-section';

export const metadata = SEO.PANEL_USERS;

export default async function UsersPanelPage() {
    const [userTableRows, availablePlots] = await Promise.all([
        getUserTableRows(),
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
