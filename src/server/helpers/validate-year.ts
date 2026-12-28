import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

// TODO: write doc
export function validateYear(value: unknown): number {
    if (typeof value !== 'string' || !/^\d{4}$/.test(value.trim())) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }
    const year = Number(value);
    if (year < 2000 || year > 2100) throw new DomainError(ErrorCode.INVALID_INPUT);

    return year;
}
