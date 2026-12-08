'use server';

import { revalidateTag } from 'next/cache';
import bcrypt from 'bcrypt';

import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { ActionResult } from '@/contracts/action-result';
import { requireSession } from '@/server/authorization/require-session';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseCreateUserInput } from '@/features/user/server/user-input-parse';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { generateLogin, generatePassword } from '@/features/user/domain/user-helpers';
import { CreateUserData } from '@/features/user/contracts/user-api-contracts';
import { mapToCreatedUserData } from '@/features/user/server/user-mapper';
import { isAdminOrBoard } from '@/server/authorization/permissions';

export async function createUser(formData: FormData): Promise<ActionResult<CreateUserData>> {
    try {
        const session = await requireSession();

        if (!isAdminOrBoard(session.role)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { firstName, lastName, role, memberSince, leasePlotIds, jointlyUsedPlotIds } =
            parseCreateUserInput(formData);

        const login = generateLogin(firstName, lastName);
        const password = generatePassword();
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
            data: mapToCreatedUserData(result, password),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
