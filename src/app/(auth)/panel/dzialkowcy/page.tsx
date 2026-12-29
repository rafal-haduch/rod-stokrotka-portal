import { SEO } from '@/config/seo';

import { requireSessionOrRedirect } from '@/server/authorization/require-session';

import { getAvailablePlotListForAssignable } from '@/features/plot/server/queries/get-available-plot-list-for-assignable';
import { getUserDetailsList } from '@/features/user/server/queries/get-user-details-list';
import { getAssignableUserRoles } from '@/features/user/domain/user-utils';

import UsersTableSection from '@/app/(auth)/panel/dzialkowcy/_components/users-table-section';

export const metadata = SEO.PANEL_USERS;

export default async function UsersPanelPage() {
    const session = await requireSessionOrRedirect();
    const assignableRoles = getAssignableUserRoles(session.role);

    const [userTableRows, availablePlots] = await Promise.all([
        getUserDetailsList(),
        getAvailablePlotListForAssignable(),
    ]);

    const mappedUserTableRows = userTableRows.map((u) => ({
        ...u,
        createdAt: new Date(u.createdAt),
        lastLogin: u.lastVisit ? new Date(u.lastVisit) : null,
    }));

    return (
        <UsersTableSection
            userTableRows={mappedUserTableRows}
            plotOptions={availablePlots.plotList}
            assignableRoles={assignableRoles}
        />
    );
}
