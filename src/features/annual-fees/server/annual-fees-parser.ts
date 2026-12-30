import { validateFeeRate, validatePayerNames } from '@/features/annual-fees/server/fee-validations';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';
import { validateCheckbox } from '@/server/helpers/validate-checkbox';
import { validateId } from '@/server/helpers/validate-id';
import { validateYear } from '@/server/helpers/validate-year';

export interface GenerateCompleteAnnualFeesListInput {
    year: number;
    areaRate: number;
    membershipFee: number;
    wasteFee: number;
}

function parseNonNegativeAmount(value: FormDataEntryValue | null): number {
    if (typeof value !== 'string' || value.trim() === '') {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }
    const parsed = Number(value.trim().replace(',', '.'));
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1_000_000) {
        throw new DomainError(ErrorCode.INVALID_INPUT);
    }
    return Math.round(parsed * 100) / 100;
}

/** Parses and validates the rates used to generate a complete annual fee list. */
export function parseGenerateCompleteAnnualFeesListInput(
    formData: FormData
): GenerateCompleteAnnualFeesListInput {
    const yearRaw = formData.get('year');
    const year = validateYear(yearRaw);

    return {
        year,
        areaRate: parseNonNegativeAmount(formData.get('areaRate')),
        membershipFee: parseNonNegativeAmount(formData.get('membershipFee')),
        wasteFee: parseNonNegativeAmount(formData.get('wasteFee')),
    };
}

export function parseCreateAnnualFeeInput(formData: FormData) {
    const yearRaw = formData.get('year');
    const plotIdRaw = formData.get('plotId');
    const plotAreaFeeRaw = formData.get('plotAreaFee');
    const membershipFeeRaw = formData.get('membershipFee');
    const wasteFeeRaw = formData.get('wasteFee');
    const electricityFeeRaw = formData.get('electricityFee');
    const isExemptFromObligationToPayRaw = formData.get('isExemptFromObligationToPay');

    const year = validateYear(yearRaw);
    const plotId = validateId(plotIdRaw);
    const plotAreaFee = validateFeeRate(plotAreaFeeRaw);
    const membershipFee = validateFeeRate(membershipFeeRaw);
    const wasteFee = validateFeeRate(wasteFeeRaw);
    const electricityFee =
        electricityFeeRaw === null || electricityFeeRaw === ''
            ? null
            : validateFeeRate(electricityFeeRaw);
    const isExemptFromObligationToPay = validateCheckbox(isExemptFromObligationToPayRaw);

    return {
        year,
        plotId,
        plotAreaFee,
        membershipFee,
        wasteFee,
        electricityFee,
        isExemptFromObligationToPay,
    };
}

export function parseUpdateAnnualFeeInput(formData: FormData) {
    const feeIdRaw = formData.get('id');
    const yearRaw = formData.get('year');
    const plotIdRaw = formData.get('plotId');
    const payerNamesRaw = formData.get('payerNames');
    const plotAreaFeeRaw = formData.get('plotAreaFee');
    const membershipFeeRaw = formData.get('membershipFee');
    const wasteFeeRaw = formData.get('wasteFee');
    const electricityFeeRaw = formData.get('electricityFee');
    const isExemptFromObligationToPayRaw = formData.get('isExemptFromObligationToPay');

    const feeId = validateId(feeIdRaw);
    const year = validateYear(yearRaw);
    const plotId = validateId(plotIdRaw);
    const payerNames = validatePayerNames(payerNamesRaw);
    const plotAreaFee = validateFeeRate(plotAreaFeeRaw);
    const membershipFee = validateFeeRate(membershipFeeRaw);
    const wasteFee = validateFeeRate(wasteFeeRaw);
    const electricityFee =
        electricityFeeRaw === null || electricityFeeRaw === ''
            ? null
            : validateFeeRate(electricityFeeRaw);
    const isExemptFromObligationToPay = validateCheckbox(isExemptFromObligationToPayRaw);

    return {
        feeId,
        year,
        plotId,
        payerNames,
        plotAreaFee,
        membershipFee,
        wasteFee,
        electricityFee,
        isExemptFromObligationToPay,
    };
}

export function parseDeleteAnnualFeeInput(formData: FormData) {
    const feeIdRaw = formData.get('id');

    const feeId = validateId(feeIdRaw);

    return {
        feeId,
    };
}
