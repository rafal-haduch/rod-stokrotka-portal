'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/shared/actions/action-result';
import { canPerform } from '@/server/auth/can-perform';
import { PERMISSION_KEYS } from '@/server/authorization/permissions';
import { requireSession } from '@/server/authorization/require-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseUpdatePlotInput } from '@/features/plot/domain/plot-input-parse';
import { plotRepository } from '@/features/plot/domain/plot-repository';
import { UpdatePlotData } from '@/features/plot/domain/plot-api-contracts';
import { mapToUpdatedPlotData } from '@/features/plot/domain/plot-mapper';

export async function updatePlot(formData: FormData): Promise<ActionResult<UpdatePlotData>> {
    try {
        const session = await requireSession();

        if (!canPerform(session.role, PERMISSION_KEYS.UPDATE_PLOT)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { id, plotNumber, area } = parseUpdatePlotInput(formData);

        const result = await plotRepository.update({ id, number: plotNumber, area });

        revalidateTag('plots');

        return {
            success: true,
            data: mapToUpdatedPlotData(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
