'use server';

import { revalidateTag } from 'next/cache';
import bcrypt from 'bcrypt';

import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { ActionResult } from '@/contracts/action-result';
import { requireSession } from '@/server/authorization/require-session';
import { isAdminOrBoard } from '@/server/authorization/permissions';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseCreateUserInput } from '@/features/user/server/user-form-data-parser';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { generateLogin, generateTemporaryPassword } from '@/features/user/server/user-utils';
import { CreatedUserResponse } from '@/features/user/contracts/user-api-contracts';
import { mapToCreatedUser } from '@/features/user/server/user-mapper';

/** Creates a user, assigns plots, and returns the generated credentials. */
export async function createUser(formData: FormData): Promise<ActionResult<CreatedUserResponse>> {
    const session = await requireSession();

    try {
        if (!isAdminOrBoard(session.role)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { firstName, lastName, role, memberSince, leasePlotIds, jointlyUsedPlotIds } =
            parseCreateUserInput(formData);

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
        revalidateTag('plots');

        // NOTE: The login and password are returned because they are needed to be passed on to the user for whom the account was created.
        return {
            success: true,
            data: mapToCreatedUser(result, password),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
