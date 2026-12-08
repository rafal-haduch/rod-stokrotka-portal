'use server';

import bcrypt from 'bcrypt';

import { ActionResult, ActionResultSuccess } from '@/contracts/action-result';
import { requireSession } from '@/server/authorization/require-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { handleActionError } from '@/server/error/handle-action-error';

import { userRepository } from '@/features/user/infrastructure/user-repository';
import { parseChangePasswordInput } from '@/features/user/server/user-input-parse';
import { enforcePasswordPolicy } from '@/features/user/domain/user-helpers';

export async function changePassword(formData: FormData): Promise<ActionResult<void>> {
    try {
        const { id, role } = await requireSession();

        if (!id || !role) {
            throw new DomainError(ErrorCode.NO_SESSION);
        }

        const { currentPassword, newPassword } = parseChangePasswordInput(formData);

        enforcePasswordPolicy(newPassword, role);

        const result = await userRepository.getPasswordHash(id);
        if (!result?.passwordHash) {
            throw new DomainError(ErrorCode.USER_NOT_FOUND);
        }

        const isPasswordMatch = await bcrypt.compare(currentPassword, result.passwordHash);
        if (!isPasswordMatch) {
            throw new DomainError(ErrorCode.WRONG_PASSWORD);
        }

        const newPasswordHash = await bcrypt.hash(newPassword, 10);

        await userRepository.updatePasswordHash(id, newPasswordHash);

        return {
            success: true,
        };
    } catch (e) {
        return handleActionError(e);
    }
}
