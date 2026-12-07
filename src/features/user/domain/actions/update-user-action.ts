'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/shared/actions/action-result';
import { requireSession } from '@/server/authorization/require-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { UpdateUserData } from '@/features/user/domain/user-api-contracts';
import { parseUpdateUserInput } from '@/features/user/domain/user-input-parse';
import { userRepository } from '@/features/user/domain/user-repository';
import { mapToUpdatedUserData } from '@/features/user/domain/user-mapper';
import { isAdminOrBoard } from '@/server/authorization/permissions';

export async function updateUser(formData: FormData): Promise<ActionResult<UpdateUserData>> {
    try {
        const session = await requireSession();

        if (!isAdminOrBoard(session.role)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const { id, name, role, ownedPlotIds, coOwnedPlotIds, usedPlotIds } =
            parseUpdateUserInput(formData);

        const result = await userRepository.update({
            id,
            name,
            role,
            ownedPlotIds,
            coOwnedPlotIds,
            usedPlotIds,
        });

        revalidateTag('users');

        return {
            success: true,
            data: mapToUpdatedUserData(result),
        };
    } catch (e) {
        return handleActionError(e);
    }
}
