import 'server-only';

import { unstable_cache } from 'next/cache';

import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';

import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

const getCachedPlotsWhichFeeCanBeAssigned = unstable_cache(
    async () => {
        const result = await annualFeesRepository.findAvailablePlotsForAssignableFee();
        return result;
    },
    ['annual-fees-table-rows'],
    {
        revalidate: 60 * 60 * 24 * 30, // 30 days
        tags: ['available-plots-for-assignable-fee'],
    }
);

/**
 * Returns list of plots which fee can be assigned for the create/update annual fee components in the management panel.
 *
 * The returned data is cached.
 *  @see {@link getCachedPlotsWhichFeeCanBeAssigned}
 */
export async function getplotsWhichFeeCanBeAssigned(): Promise<PlotMinimalReference[]> {
    const session = await requireSessionOrThrow();
    requireAdminOrBoardRoleOrThrow(session.role);

    return getCachedPlotsWhichFeeCanBeAssigned();
}
