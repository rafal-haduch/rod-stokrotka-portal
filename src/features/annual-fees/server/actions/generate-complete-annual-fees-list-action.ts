'use server';

import { revalidateTag } from 'next/cache';
import { Prisma } from '@prisma/client';

import { ActionResult } from '@/contracts/action-result';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { handleActionError } from '@/server/error/handle-action-error';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import { parseGenerateCompleteAnnualFeesListInput } from '@/features/annual-fees/server/annual-fees-parser';

export interface GenerateAnnualFeesListResponse {
    year: number;
    generatedCount: number;
}

export async function generateCompleteAnnualFeesListAction(
    formData: FormData
): Promise<ActionResult<GenerateAnnualFeesListResponse>> {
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
            if (area === undefined || !Number.isFinite(area) || area <= 0) {
                throw new DomainError(ErrorCode.ANNUAL_FEE_PLOT_AREA_MISSING);
            }
            const payerNamesSnapshot = plot.members
                .map(({ user }) => `${user.firstName} ${user.lastName}`)
                .join(', ');
            return {
                year: input.year,
                plotId: plot.id,
                payerNamesSnapshot: payerNamesSnapshot,
                plotAreaFee: Math.round(area * input.areaRate * 100) / 100,
                wasteFee: input.wasteFee,
                membershipFee: input.membershipFee,
                // NOTE: Electricity requires a seasonal meter reading and is entered later.
                electricityFee: plot.isConnectedToElectricityGrid ? 0 : null,
            };
        });

        let result;
        try {
            result = await annualFeesRepository.createMany(fees);
        } catch (error) {
            // A single createMany statement is atomic; a unique conflict won't leave a partial list.
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new DomainError(ErrorCode.ANNUAL_FEE_LIST_ALREADY_EXISTS);
            }
            throw error;
        }

        revalidateTag('annual-fees');
        return { success: true, data: { year: input.year, generatedCount: result.count } };
    } catch (error) {
        return handleActionError(error);
    }
}
