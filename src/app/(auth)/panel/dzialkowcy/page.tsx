import { SEO } from '@/config/seo';

import { getUserDetailsList } from '@/features/user/server/queries/get-user-details-list';
import { getAvailablePlotOptions } from '@/features/plot/server/queries/get-available-plot-options';

import UsersTableSection from '@/app/(auth)/panel/dzialkowcy/_components/users-table-section';

export const metadata = SEO.PANEL_USERS;

export default async function UsersPanelPage() {
    const [userTableRows, availablePlots] = await Promise.all([
        getUserDetailsList(),
        getAvailablePlotOptions(),
    ]);

    const mappedUserTableRows = userTableRows.map((u) => ({
        ...u,
        createdAt: new Date(u.createdAt),
        lastLogin: u.lastVisit ? new Date(u.lastVisit) : null,
    }));

    return (
        <UsersTableSection
            userTableRows={mappedUserTableRows}
            plotOptions={availablePlots.plotOptions}
        />
    );
}
