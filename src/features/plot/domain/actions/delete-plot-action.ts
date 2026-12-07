'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/shared/actions/action-result';
import { canPerform } from '@/server/auth/can-perform';
import { PERMISSION_KEYS } from '@/server/authorization/permissions';
import { requireSession } from '@/server/authorization/require-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { plotRepository } from '@/features/plot/domain/plot-repository';
import { parseDeletePlotInput } from '@/features/plot/domain/plot-input-parse';
import { DeletePlotData } from '@/features/plot/domain/plot-api-contracts';

export async function deletePlot(formData: FormData): Promise<ActionResult<DeletePlotData>> {
    try {
        const session = await requireSession();

        if (!canPerform(session.role, PERMISSION_KEYS.DELETE_PLOT)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { id } = parseDeletePlotInput(formData);

        await plotRepository.delete(id);

        revalidateTag('plots');

        return {
            success: true,
            data: {
                id: id,
            },
        };
    } catch (e) {
        return handleActionError(e);
    }
}
