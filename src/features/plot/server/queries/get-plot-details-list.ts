import 'server-only';

import { unstable_cache } from 'next/cache';

import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';

import { GetPlotDetailsListResponse } from '@/features/plot/server/plot-api-responses';
import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import { mapToPlotDetailsList } from '@/features/plot/server/plot-mappers';

const getCachedPlotDetailsList = unstable_cache(
    async () => {
        const result = await plotRepository.findAllPlotDetails();
        return mapToPlotDetailsList(result);
    },
    ['plot-table-rows'],
    {
        revalidate: 60 * 60 * 24 * 30, // 30 days
        tags: ['plots'],
    }
);

/**
 * Returns plot details for the plots table in the management panel.
 *
 * The returned data is cached.
 *  @see {@link getCachedPlotDetailsList}
 */
export async function getPlotDetailsList(): Promise<GetPlotDetailsListResponse> {
    const session = await requireSessionOrThrow();
    requireAdminOrBoardRoleOrThrow(session.role);

    return getCachedPlotDetailsList();
}
