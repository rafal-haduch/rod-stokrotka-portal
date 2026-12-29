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

/** Creates a user, assigns plots, and returns the generated credentials. */
export async function createUser(formData: FormData): Promise<ActionResult<CreatedUserResponse>> {
    try {
        const session = await requireSessionOrThrow();
        requireAdminOrBoardRoleOrThrow(session.role);

        const { firstName, lastName, role, memberSince, leasePlotIds, jointlyUsedPlotIds } =
            parseCreateUserInput(formData);

        if (role === UserRole.ADMIN && session.role !== UserRole.ADMIN) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const login = generateLogin(firstName, lastName);
        const password = generateTemporaryPassword();
        const passwordHash = await bcrypt.hash(password, 10);

        const result = await userRepository.create({
            firstName,
            lastName,
            role,
            memberSince,
            login,
            passwordHash,
            leasePlotIds,
            jointlyUsedPlotIds,
        });

        revalidateTag('users');
        revalidateTag('plots'); //REVIEW: Is it needed?
        if (leasePlotIds.length > 0 || jointlyUsedPlotIds.length > 0) {
            revalidateTag('available-plots-for-assignable-fee');
        }

        // NOTE: The login and password are returned because they are needed to be passed on to the user for whom the account was created.
        return {
            success: true,
            data: mapToCreatedUser(result, password),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
