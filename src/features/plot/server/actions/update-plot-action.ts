'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseUpdatePlotInput } from '@/features/plot/server/plot-form-data-parsers';
import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import { UpdatedPlotResponse } from '@/features/plot/server/plot-api-responses';
import { mapToUpdatedPlot } from '@/features/plot/server/plot-mappers';

export async function updatePlot(formData: FormData): Promise<ActionResult<UpdatedPlotResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const { id, plotNumber, ...plotData } = parseUpdatePlotInput(formData);

        const result = await plotRepository.update({ id, number: plotNumber, ...plotData });

        revalidateTag('plots');
        //REVIEW: shoud revalidate user tag?

        return {
            success: true,
            data: mapToUpdatedPlot(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
