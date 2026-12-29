'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { handleActionError } from '@/server/error/handle-action-error';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import { parseGenerateCompleteAnnualFeesListInput } from '@/features/annual-fees/server/annual-fees-parser';

export interface CompleteMissingAnnualFeesResponse {
    year: number;
    generatedCount: number;
}

export async function completeMissingAnnualFees(
    formData: FormData
): Promise<ActionResult<CompleteMissingAnnualFeesResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const input = parseGenerateCompleteAnnualFeesListInput(formData);
        const plots = await annualFeesRepository.findPlotsForAnnualFeesGeneration();
        if (plots.length === 0) {
            throw new DomainError(ErrorCode.ANNUAL_FEE_NO_PLOTS);
        }

        const fees = plots.map((plot) => {
            const area = plot.area.toNumber();
            if (!Number.isFinite(area) || area <= 0) {
                throw new DomainError(ErrorCode.ANNUAL_FEE_PLOT_AREA_MISSING);
            }
            return {
                year: input.year,
                plotId: plot.id,
                payerNamesSnapshot: plot.members
                    .map(({ user }) => `${user.firstName} ${user.lastName}`)
                    .join(', '),
                plotAreaFee: Math.round(area * input.areaRate * 100) / 100,
                wasteFee: input.wasteFee,
                membershipFee: input.membershipFee,
                electricityFee: plot.isConnectedToElectricityGrid ? 0 : null,
            };
        });

        const result = await annualFeesRepository.createManyMissing(fees);

        revalidateTag('annual-fees');

        return { success: true, data: { year: input.year, generatedCount: result.count } };
    } catch (error) {
        return handleActionError(error);
    }
}
