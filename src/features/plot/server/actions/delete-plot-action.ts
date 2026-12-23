'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';
import { handleActionError } from '@/server/error/handle-action-error';

import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import { parseDeletePlotInput } from '@/features/plot/server/plot-form-data-parsers';
import { DeletedPlotResponse } from '@/features/plot/server/plot-api-responses';

export async function deletePlot(formData: FormData): Promise<ActionResult<DeletedPlotResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const { id } = parseDeletePlotInput(formData);

        await plotRepository.delete(id);

        revalidateTag('plots');
        //REVIEW: shoud revalidate user tag?

        return {
            success: true,
            data: {
                id,
            },
        };
    } catch (e) {
        return handleActionError(e);
    }
}
