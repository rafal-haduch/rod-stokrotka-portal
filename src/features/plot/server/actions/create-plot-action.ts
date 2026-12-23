'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';
import { handleActionError } from '@/server/error/handle-action-error';

import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import { CreatedPlotResponse } from '@/features/plot/server/plot-api-responses';
import { parseCreatePlotInput } from '@/features/plot/server/plot-form-data-parsers';
import { mapToCreatedPlot } from '@/features/plot/server/plot-mappers';

export async function createPlot(formData: FormData): Promise<ActionResult<CreatedPlotResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const { number, area } = parseCreatePlotInput(formData);

        const result = await plotRepository.create({ number, area });

        revalidateTag('plots');

        return {
            success: true,
            data: mapToCreatedPlot(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
