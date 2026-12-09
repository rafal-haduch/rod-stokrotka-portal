import 'server-only';

import { unstable_cache } from 'next/cache';

import { GetUserAccountDetailsListResponse } from '@/features/user/contracts/user-api-contracts';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { mapToUserAccountDetailsList } from '@/features/user/server/user-mapper';
import { requireSession } from '@/server/authorization/require-session';
import { requireAdminOrBoardRole } from '@/server/authorization/require-admin-or-board-role';

const getCachedUserAccountDetailsList = unstable_cache(
    async () => {
        const result = await userRepository.findAllUserAccountDetails();
        return mapToUserAccountDetailsList(result);
    },
    ['user-table-rows'],
    {
        revalidate: 60 * 60 * 24 * 30, // 30 days
        tags: ['users'],
    }
);

/**
 * Returns account details for the CMS users table.
 *
 * Cached for 15 days; revalidated (`revalidateTag('users')`)when the `users` tag is invalidated.
 */
export async function getUserAccountDetailsList(): Promise<GetUserAccountDetailsListResponse> {
    const session = await requireSession();
    requireAdminOrBoardRole(session.role);

    return getCachedUserAccountDetailsList();
}
