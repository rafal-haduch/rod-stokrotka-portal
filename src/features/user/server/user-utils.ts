import { randomBytes } from 'crypto';
import { UserRole } from '@prisma/client';

import { isAdminOrBoard } from '@/server/authorization/permissions';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

function normalizeLoginPart(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]/g, '');
}

/** Creates a login for a user account, WITHOUT checking for its uniqueness! */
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

/** Generates a random temporary password for a new account. */
export function generateTemporaryPassword(): string {
    return randomBytes(9).toString('base64url');
}

/** Enforces the password rules for the user's role. */
export function enforcePasswordPolicy(password: string, role: UserRole): void {
    const meetsMinimumLength = password.length >= 8;
    const meetsPrivilegedRoleRules = /(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(password);

    if (!meetsMinimumLength || (isAdminOrBoard(role) && !meetsPrivilegedRoleRules)) {
        throw new DomainError(ErrorCode.WEAK_PASSWORD);
    }
}
