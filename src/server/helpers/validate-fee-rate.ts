import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

export function validateFeeRate(value: unknown): number {
    if (typeof value !== 'string' || value.trim() === '') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const normalized = value.trim().replace(',', '.');
    const amount = Number(normalized);

    if (!Number.isFinite(amount) || amount < 0 || amount > 10_000) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    return Math.round(amount * 100) / 100;
}
