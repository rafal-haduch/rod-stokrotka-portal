'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/shared/actions/action-result';
import { requireSession } from '@/server/authorization/require-session';
import { isAdminOrBoard } from '@/server/auth/is-admin-or-board';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseDeleteUserInput } from '@/features/user/domain/user-input-parse';
import { userRepository } from '@/features/user/domain/user-repository';
import { DeleteUserData } from '@/features/user/domain/user-api-contracts';

export async function deleteUser(formData: FormData): Promise<ActionResult<DeleteUserData>> {
    try {
        const session = await requireSession();

        if (!isAdminOrBoard(session.role)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { id } = parseDeleteUserInput(formData);

        await userRepository.delete(id);

        revalidateTag('users');

        return {
            success: true,
            data: {
                id: id,
            },
        };
    } catch (e) {
        return handleActionError(e);
    }
}
