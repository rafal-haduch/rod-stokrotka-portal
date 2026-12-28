import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

export function validateCheckbox(value: FormDataEntryValue | null): boolean {
    if (value === null) return false; // checkbox niezaznaczony
    if (value === 'true') return true;

    throw new DomainError(ErrorCode.INVALID_INPUT);
}
