'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';

import { handleActionError } from '@/server/error/handle-action-error';

import { DeletedAnnualFeeResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import { parseDeleteAnnualFeeInput } from '@/features/annual-fees/server/annual-fees-parser';
import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import { mapToDeletedAnnualFee } from '@/features/annual-fees/server/annual-fees-mappers';

/** Deletes an annual fee. */
export async function deleteAnnualFee(
    formData: FormData
): Promise<ActionResult<DeletedAnnualFeeResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const { feeId } = parseDeleteAnnualFeeInput(formData);

        const result = await annualFeesRepository.delete({
            feeId,
        });

        revalidateTag('annual-fees');

        return {
            success: true,
            data: mapToDeletedAnnualFee(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
