import 'server-only';

import { unstable_cache } from 'next/cache';

import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';

import { GetAvailablePlotListForAssignableResponse } from '@/features/plot/server/plot-api-responses';
import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import { mapToAvailablePlotListForAssignable } from '@/features/plot/server/plot-mappers';

const getCachedAvailablePlotListForAssignable = unstable_cache(
    async () => {
        const result = await plotRepository.findAvailablePlotsForAssignable();

        return mapToAvailablePlotListForAssignable(result);
    },
    ['available-plots'],
    {
        revalidate: 60 * 60 * 24 * 30, // 30 days
        tags: ['plots'],
    }
);

/**
 * Returns available plot option list for UI select inputs.
 *
 * The returned data is cached.
 *  @see {@link getCachedAvailablePlotListForAssignable}
 */
export async function getAvailablePlotListForAssignable(): Promise<GetAvailablePlotListForAssignableResponse> {
    const session = await requireSessionOrThrow();
    requireAdminOrBoardRoleOrThrow(session.role);

    return getCachedAvailablePlotListForAssignable();
}
