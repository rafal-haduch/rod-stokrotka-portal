import { UserRole } from '@prisma/client';

import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

/** Validates a user role. */
export function validateUserRole(value: unknown): UserRole {
    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    if (!Object.values(UserRole).includes(value as UserRole)) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    return value as UserRole;
}

const MAX_USER_NAME_LENGTH = 50;

/** Trims and validates a user's name. */
export function validateUserName(value: unknown): string {
    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const normalized = value.trim().replace(/\s+/g, ' ');

    if (normalized.length === 0) {
        throw new DomainError(ErrorCode.EMPTY_INPUT);
    }

    if (normalized.length > MAX_USER_NAME_LENGTH) {
        throw new DomainError(ErrorCode.INVALID_INPUT, 'name');
    }

    return normalized;
}

/** Trims and validates a password. */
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

/** Parses an optional date in DD.MM.YYYY format. */
export function validateOptionalDate(value: unknown): Date | null {
    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const trimmed = value.trim();

    if (!trimmed) {
        return null;
    }

    const match = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(trimmed);
    if (!match) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const [, dayText, monthText, yearText] = match;
    const day = Number(dayText);
    const month = Number(monthText);
    const year = Number(yearText);
    const date = new Date(year, month - 1, day);

    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    return date;
}

export function validatePlotAssignments(leasePlotIds: number[], jointlyUsedPlotIds: number[]): void {
    if (leasePlotIds.some((id) => jointlyUsedPlotIds.includes(id))) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }
}
