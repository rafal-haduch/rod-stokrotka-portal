import 'server-only';

import { unstable_cache } from 'next/cache';

import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';

import { GetUserDetailsListResponse } from '@/features/user/server/user-api-responses';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { mapToUserDetailsList } from '@/features/user/server/user-mapper';

const getCachedUserDetailsList = unstable_cache(
    async () => {
        const result = await userRepository.findAllUserDetails();
        return mapToUserDetailsList(result);
    },
    ['user-table-rows'],
    {
        revalidate: 60 * 60 * 24 * 30, // 30 days
        tags: ['users'],
    }
);

/**
 * Returns account details for the users table in the management panel.
 *
 * The returned data is cached.
 *  @see {@link getCachedUserDetailsList}
 */
export async function getUserDetailsList(): Promise<GetUserDetailsListResponse> {
    const session = await requireSessionOrThrow();
    requireAdminOrBoardRoleOrThrow(session.role);

    return getCachedUserDetailsList();
}
