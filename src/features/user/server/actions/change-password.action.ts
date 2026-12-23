'use server';

import bcrypt from 'bcrypt';

import { ActionResult } from '@/contracts/action-result';
import { requireSessionOrThrow } from '@/server/authorization/require-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { userRepository } from '@/features/user/infrastructure/user-repository';
import { parseChangePasswordInput } from '@/features/user/server/user-form-data-parser';
import { enforcePasswordPolicy } from '@/features/user/server/user-utils';

/** Changes the signed-in user's password after verifying the current password. */
export async function changePassword(formData: FormData): Promise<ActionResult<void>> {
    try {
        const session = await requireSessionOrThrow();
        const { currentPassword, newPassword } = parseChangePasswordInput(formData);

        enforcePasswordPolicy(newPassword, session.role);

        const result = await userRepository.findPasswordHashByUserId(session.id);
        if (!result?.passwordHash) {
            throw new DomainError(ErrorCode.USER_NOT_FOUND);
        }

        const isPasswordMatch = await bcrypt.compare(currentPassword, result.passwordHash);
        if (!isPasswordMatch) {
            throw new DomainError(ErrorCode.WRONG_PASSWORD);
        }

        const newPasswordHash = await bcrypt.hash(newPassword, 10);

        await userRepository.updatePasswordHashByUserId(session.id, newPasswordHash);

        return {
            success: true,
        };
    } catch (e) {
        return handleActionError(e);
    }
}
