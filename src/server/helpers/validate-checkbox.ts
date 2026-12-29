import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

export function validateCheckbox(value: FormDataEntryValue | null): boolean {
    if (value === null) return false; // checkbox unchecked
    if (value === 'on') return true;

    throw new DomainError(ErrorCode.INVALID_INPUT);
}
