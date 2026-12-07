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
import { CreatePlotData } from '@/features/plot/domain/plot-api-contracts';
import { parseCreatePlotInput } from '@/features/plot/domain/plot-input-parse';
import { mapToCreatedPlotData } from '@/features/plot/domain/plot-mapper';

export async function createPlot(formData: FormData): Promise<ActionResult<CreatePlotData>> {
    try {
        const session = await requireSession();

        if (!canPerform(session.role, PERMISSION_KEYS.CREATE_PLOT)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { number, area } = parseCreatePlotInput(formData);

        const result = await plotRepository.create({ number, area });

        revalidateTag('plots');

        return {
            success: true,
            data: mapToCreatedPlotData(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
