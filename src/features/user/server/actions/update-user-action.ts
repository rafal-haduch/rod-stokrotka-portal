'use server';

import { revalidateTag } from 'next/cache';

import { ActionResult } from '@/contracts/action-result';
import { requireSession } from '@/server/authorization/require-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { UpdateUserData } from '@/features/user/contracts/user-api-contracts';
import { parseUpdateUserInput } from '@/features/user/server/user-input-parse';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { mapToUpdatedUserData } from '@/features/user/server/user-mapper';
import { isAdminOrBoard } from '@/server/authorization/permissions';

export async function updateUser(formData: FormData): Promise<ActionResult<UpdateUserData>> {
    try {
        const session = await requireSession();

        if (!isAdminOrBoard(session.role)) {
            throw new DomainError(ErrorCode.NO_PERMISSION);
        }

        const {
            id,
            name,
            role,
            leasePlotsIdRaw: ownedPlotIds,
            jointlyUsedPlotsIdRaw: coOwnedPlotIds,
            usedPlotIds,
        } = parseUpdateUserInput(formData);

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
