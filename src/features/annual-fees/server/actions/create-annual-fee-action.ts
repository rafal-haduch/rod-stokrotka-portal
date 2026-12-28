'use server';

import { UserRole } from '@prisma/client';
import { revalidateTag } from 'next/cache';
import bcrypt from 'bcrypt';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { requireAdminOrBoardRoleOrThrow } from '@/server/authorization/require-admin-or-board-role';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseCreateUserInput } from '@/features/user/server/user-form-data-parser';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { generateLogin, generateTemporaryPassword } from '@/features/user/server/user-utils';
import { CreatedUserResponse } from '@/features/user/server/user-api-responses';
import { mapToCreatedUser } from '@/features/user/server/user-mapper';
import { CreatedAnnualFeeResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import { parseCreateAnnualFeeInput } from '@/features/annual-fees/server/annual-fees-parser';
import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import { mapToCreatedAnnualFee } from '@/features/annual-fees/server/annual-fees-mappers';

/** Creates a user, assigns plots, and returns the generated credentials. */
export async function createAnnualFee(
    formData: FormData
): Promise<ActionResult<CreatedAnnualFeeResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const {
            year,
            plotId,
            plotAreaFee,
            membershipFee,
            wasteFee,
            electricityFee,
            isExemptFromObligationToPay,
        } = parseCreateAnnualFeeInput(formData);

        const userNamesAssignedToPlot =
            await plotRepository.findUserNamesAssignedToPlotByPlotId(plotId);
        if (!userNamesAssignedToPlot)
            throw new DomainError(ErrorCode.NO_USERS_ASSIGNED_TO_PLOT_FOR_FEE_IS_CREATE);

        const payerNames =
            userNamesAssignedToPlot.members
                .map(({ user }) => `${user.firstName} ${user.lastName}`)
                .join(', ') ?? '';

        const result = await annualFeesRepository.create({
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

        // NOTE: The login and password are returned because they are needed to be passed on to the user for whom the account was created.
        return {
            success: true,
            data: mapToCreatedAnnualFee(result, userNamesAssignedToPlot.number),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
