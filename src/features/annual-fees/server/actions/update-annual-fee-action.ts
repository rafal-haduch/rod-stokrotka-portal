'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';

import { handleActionError } from '@/server/error/handle-action-error';

import { UpdatedAnnualFeeResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import { parseUpdateAnnualFeeInput } from '@/features/annual-fees/server/annual-fees-parser';
import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import { mapToUpdatedAnnualFee } from '@/features/annual-fees/server/annual-fees-mappers';

/** Updates an annual fee and returns the complete table row. */
export async function updateAnnualFee(
    formData: FormData
): Promise<ActionResult<UpdatedAnnualFeeResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const {
            feeId,
            year,
            plotId,
            payerNames,
            plotAreaFee,
            membershipFee,
            wasteFee,
            electricityFee,
            isExemptFromObligationToPay,
        } = parseUpdateAnnualFeeInput(formData);

        const result = await annualFeesRepository.update({
            feeId,
            year,
            plotId,
            payerNames,
            plotAreaFee,
            membershipFee,
            wasteFee,
            electricityFee,
            isExemptFromObligationToPay,
        });

        revalidateTag('annual-fees');

        return {
            success: true,
            data: mapToUpdatedAnnualFee(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
