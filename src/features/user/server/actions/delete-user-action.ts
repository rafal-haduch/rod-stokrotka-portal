'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { isAdminOrBoard } from '@/server/authorization/permissions';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseDeleteUserInput } from '@/features/user/server/user-form-data-parser';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { DeletedUserResponse } from '@/features/user/server/user-api-responses';

/** Permanently deletes a user and their plot assignments. */
export async function deleteUser(formData: FormData): Promise<ActionResult<DeletedUserResponse>> {
    try {
        const session = await requireSessionOrThrow();
        if (!isAdminOrBoard(session.role)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { id } = parseDeleteUserInput(formData);

        await userRepository.hardDelete(id);

        revalidateTag('users');

        return {
            success: true,
            data: {
                id,
            },
        };
    } catch (e) {
        return handleActionError(e);
    }
}
