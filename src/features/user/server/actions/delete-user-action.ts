'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSession } from '@/server/authorization/require-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { parseDeleteUserInput } from '@/features/user/server/user-input-parse';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { DeleteUserData } from '@/features/user/contracts/user-api-contracts';
import { isAdminOrBoard } from '@/server/authorization/permissions';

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
