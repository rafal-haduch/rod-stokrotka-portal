import 'server-only';

import { unstable_cache } from 'next/cache';

import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';

import { GetAnnualFeesDetailsListResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import { mapToAnnualFeesDetailsList } from '@/features/annual-fees/server/annual-fees-mappers';

const getCachedAnnualFeesDetailsList = unstable_cache(
    async () => {
        const result = await annualFeesRepository.findAllAnnualFeesDetails();
        return mapToAnnualFeesDetailsList(result);
    },
    // Bump this key when the cached response shape changes so old flat plotId payloads
    // cannot be returned after switching the client contract to plot: { id, number }.
    ['annual-fees-table-rows'],
    {
        revalidate: 60 * 60 * 24 * 30, // 30 days
        tags: ['annual-fees'],
    }
);

/**
 * Returns annual fee details for the annual fees table in the management panel.
 *
 * The returned data is cached.
 *  @see {@link getCachedAnnualFeesDetailsList}
 */
export async function getAnnualFeesDetailsList(): Promise<GetAnnualFeesDetailsListResponse> {
    const session = await requireSessionOrThrow();
    requireAdminOrBoardRoleOrThrow(session.role);

    return getCachedAnnualFeesDetailsList();
}
