import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

export function validatePayerNames(value: FormDataEntryValue | null): string {
    const MAX_LENGTH = 1000;

    if (typeof value !== 'string') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    const payerNames = value.trim();

    if (payerNames.length === 0 || payerNames.length > MAX_LENGTH) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }

    return payerNames;
}
