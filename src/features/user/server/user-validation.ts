import { UserRole } from '@prisma/client';

import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

export function validateRole(value: unknown): UserRole {
    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    if (!(value in UserRole)) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const normalized = value as UserRole;

    return normalized;
}

const MAX_NAME_LENGTH = 50;

export function validateUserName(value: unknown): string {
    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const normalized = value.trim().replace(/\s+/g, ' ');

    if (normalized.length === 0) {
        throw new DomainError(ErrorCode.EMPTY_INPUT);
    }

    if (normalized.length > MAX_NAME_LENGTH) {
        throw new DomainError(ErrorCode.INVALID_INPUT, 'name');
    }

    return normalized;
}

export function validateUserPassword(value: unknown): string {
    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const trimmed = value.trim();

    if (trimmed.length === 0) {
        throw new DomainError(ErrorCode.EMPTY_INPUT);
    }

    if (trimmed.length > 128) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    return trimmed;
}

export function validateDate(value: unknown): Date | null {
    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const trimmed = value.trim();

    if (trimmed.length > 8) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    if (!trimmed) {
        return null;
    }

    return new Date(trimmed);
}
