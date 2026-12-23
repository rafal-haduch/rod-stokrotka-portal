import 'server-only';

import type { UserRole } from '@prisma/client';

import { validateId } from '@/server/helpers/validate-id';

import { validatePlotIds } from '@/features/plot/server/plot-validations';

import {
    validateUserName,
    validateUserRole,
    validateUserPassword,
    validateOptionalDate,
    validatePlotAssignments,
} from '@/features/user/server/user-validation';
import type { PlotIdsAssignedToUser } from '@/features/user/domain/user-types';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

// --- Create User ---

interface CreateUserInput extends PlotIdsAssignedToUser {
    firstName: string;
    lastName: string;
    role: UserRole;
    memberSince: Date | null;
}

/** Parses and validates form data for user creation. */
export function parseCreateUserInput(formData: FormData): CreateUserInput {
    const firstNameRaw = formData.get('firstName');
    const lastNameRaw = formData.get('lastName');
    const roleRaw = formData.get('role');
    const memberSinceRaw = formData.get('rodMemberSince');
    const leasePlotIdsRaw = formData.getAll('leasePlotIds');
    const jointlyUsedPlotIdsRaw = formData.getAll('jointlyUsedPlotIds');

    const firstName = validateUserName(firstNameRaw);
    const lastName = validateUserName(lastNameRaw);
    const role = validateUserRole(roleRaw);
    const memberSince = validateOptionalDate(memberSinceRaw);
    const leasePlotIds = validatePlotIds(leasePlotIdsRaw);
    const jointlyUsedPlotIds = validatePlotIds(jointlyUsedPlotIdsRaw);

    validatePlotAssignments(leasePlotIds, jointlyUsedPlotIds);

    return { firstName, lastName, role, memberSince, leasePlotIds, jointlyUsedPlotIds };
}

// --- Update User ---

interface UpdateUserInput extends PlotIdsAssignedToUser {
    id: number;
    firstName: string;
    lastName: string;
    role: UserRole;
    memberSince: Date | null;
}

/** Parses and validates form data for user updates. */
export function parseUpdateUserInput(formData: FormData): UpdateUserInput {
    const idRaw = formData.get('userId');
    const firstNameRaw = formData.get('firstName');
    const lastNameRaw = formData.get('lastName');
    const roleRaw = formData.get('role');
    const memberSinceRaw = formData.get('memberSince');
    const leasePlotIdsRaw = formData.getAll('leasePlotIds');
    const jointlyUsedPlotIdsRaw = formData.getAll('jointlyUsedPlotIds');

    const id = validateId(idRaw);
    const firstName = validateUserName(firstNameRaw);
    const lastName = validateUserName(lastNameRaw);
    const role = validateUserRole(roleRaw);
    const memberSince = validateOptionalDate(memberSinceRaw);
    const leasePlotIds = validatePlotIds(leasePlotIdsRaw);
    const jointlyUsedPlotIds = validatePlotIds(jointlyUsedPlotIdsRaw);

    validatePlotAssignments(leasePlotIds, jointlyUsedPlotIds);

    return {
        id,
        firstName,
        lastName,
        memberSince,
        role,
        leasePlotIds,
        jointlyUsedPlotIds,
    };
}

// --- Delete User ---

interface DeleteUserInput {
    id: number;
}

/** Parses and validates form data for user deletion. */
export function parseDeleteUserInput(formData: FormData): DeleteUserInput {
    const idRaw = formData.get('userId');

    const id = validateId(idRaw);

    return { id };
}

// --- Change Password ---

interface ChangePasswordInput {
    currentPassword: string;
    newPassword: string;
}

/** Parses and validates form data for a password change. */
export function parseChangePasswordInput(formData: FormData): ChangePasswordInput {
    const currentPasswordRaw = formData.get('currentPassword');
    const newPasswordRaw = formData.get('newPassword');
    const passwordConfirmationRaw = formData.get('newPasswordRepeat');

    if (newPasswordRaw !== passwordConfirmationRaw) {
        throw new DomainError(ErrorCode.NEW_PASSWORDS_MISMATCH);
    }

    if (newPasswordRaw === currentPasswordRaw) {
        throw new DomainError(ErrorCode.SAME_NEW_PASSWORD);
    }

    const currentPassword = validateUserPassword(currentPasswordRaw);
    const newPassword = validateUserPassword(newPasswordRaw);

    return { currentPassword, newPassword };
}
