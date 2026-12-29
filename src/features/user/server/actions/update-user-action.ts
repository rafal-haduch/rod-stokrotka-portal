'use server';

import { UserRole } from '@prisma/client';
import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { isAdminOrBoard } from '@/server/authorization/permissions';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { UpdatedUserResponse } from '@/features/user/server/user-api-responses';
import { parseUpdateUserInput } from '@/features/user/server/user-form-data-parser';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { mapToUpdatedUser } from '@/features/user/server/user-mapper';

/** Updates a user's details and plot assignments. */
export async function updateUser(formData: FormData): Promise<ActionResult<UpdatedUserResponse>> {
    try {
        const session = await requireSessionOrThrow();
        if (!isAdminOrBoard(session.role)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { id, firstName, lastName, role, memberSince, leasePlotIds, jointlyUsedPlotIds } =
            parseUpdateUserInput(formData);

        if (role === UserRole.ADMIN && session.role !== UserRole.ADMIN) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const result = await userRepository.update({
            id,
            firstName,
            lastName,
            role,
            memberSince,
            leasePlotIds,
            jointlyUsedPlotIds,
        });

        revalidateTag('users');
        if (leasePlotIds.length > 0 || jointlyUsedPlotIds.length > 0) {
            revalidateTag('available-plots-for-assignable-fee');
        }

        return {
            success: true,
            data: mapToUpdatedUser(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
