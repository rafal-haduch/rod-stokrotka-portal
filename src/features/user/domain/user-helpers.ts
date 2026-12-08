import { randomBytes } from 'crypto';
import { UserRole } from '@prisma/client';

import { USER_ROLE_LABEL } from '@/features/user/domain/user-constants';
import { isAdminOrBoard } from '@/server/authorization/permissions';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

/**
 * @returns A Polish display label for the given UserUserRole. If UserUserRole is missing, returns a fallback placeholder `-`.
 */
export function getUserRoleLabel(UserRole: UserRole | null | undefined) {
    if (!UserRole) return '-';

    return USER_ROLE_LABEL[UserRole];
}

function normalizeLoginPart(value: string): string {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9ąćęłńóśźż]/g, '');
}
/**
 * Generates a login candidate in the format: firstnamel123.
 * Check the result for uniqueness before saving it.
 */
export function generateLogin(firstName: string, lastName: string): string {
    const normalizedFirstName = normalizeLoginPart(firstName);
    const normalizedLastName = normalizeLoginPart(lastName);

    if (!normalizedFirstName || !normalizedLastName) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const lastNameInitial = normalizedLastName[0];
    const numberSuffix = Math.floor(Math.random() * 900) + 100;

    return `${normalizedFirstName}${lastNameInitial}${numberSuffix}`;
}

/**
 * Generates a random temporary password for a new user account.
 *
 * The password is a 12-character alphanumeric string derived from
 * a base-64url encoded random value.
 *
 * @returns Random temporary password
 */
export function generatePassword(): string {
    return randomBytes(9).toString('base64url');
}

/** TODO: Write JSDoc */
export function enforcePasswordPolicy(password: string, role: UserRole): void {
    if (isAdminOrBoard(role)) {
        if (!/(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(password) || password.length < 8) {
            throw new DomainError(ErrorCode.WEAK_PASSWORD);
        }
    } else {
        if (password.length < 8) {
            throw new DomainError(ErrorCode.WEAK_PASSWORD);
        }
    }
}
