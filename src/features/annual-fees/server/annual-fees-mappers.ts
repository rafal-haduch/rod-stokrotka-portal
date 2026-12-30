import { AnnualFeesDetailsListFromDb } from '@/features/annual-fees/infrastructure/annual-fees-queries';
import { annualFeesRepository } from '@/features/annual-fees/infrastructure/annual-fees-repository';
import {
    CreatedAnnualFeeResponse,
    DeletedAnnualFeeResponse,
    GetAnnualFeesDetailsListResponse,
    UpdatedAnnualFeeResponse,
} from '@/features/annual-fees/server/annual-fees-api-response';

/** Maps the annual fee details list query results (from database) to the client response. */
export function mapToAnnualFeesDetailsList(
    input: AnnualFeesDetailsListFromDb
): GetAnnualFeesDetailsListResponse {
    return input.map((annualFee) => ({
        id: annualFee.id,
        year: annualFee.year,
        plot: { id: annualFee.plot.id, number: annualFee.plot.number },
        payerNames: annualFee.payerNamesSnapshot,
        isExemptFromObligationToPay: annualFee.isExemptFromObligationToPay,
        plotAreaFee: annualFee.plotAreaFee.toNumber(),
        membershipFee: annualFee.membershipFee.toNumber(),
        wasteFee: annualFee.wasteFee.toNumber(),
        electricityFee: annualFee.electricityFee?.toNumber() ?? null,
    }));
}

export function mapToCreatedAnnualFee(
    input: Awaited<ReturnType<typeof annualFeesRepository.create>>
): CreatedAnnualFeeResponse {
    return {
        id: input.id,
        year: input.year,
        plot: { id: input.plot.id, number: input.plot.number },
        payerNames: input.payerNamesSnapshot,
        isExemptFromObligationToPay: input.isExemptFromObligationToPay,
        plotAreaFee: input.plotAreaFee.toNumber(),
        membershipFee: input.membershipFee.toNumber(),
        wasteFee: input.wasteFee.toNumber(),
        electricityFee: input.electricityFee?.toNumber() ?? null,
    };
}

export function mapToUpdatedAnnualFee(
    input: Awaited<ReturnType<typeof annualFeesRepository.update>>
): UpdatedAnnualFeeResponse {
    return {
        id: input.id,
        year: input.year,
        plot: { id: input.plot.id, number: input.plot.number },
        payerNames: input.payerNamesSnapshot,
        isExemptFromObligationToPay: input.isExemptFromObligationToPay,
        plotAreaFee: input.plotAreaFee.toNumber(),
        membershipFee: input.membershipFee.toNumber(),
        wasteFee: input.wasteFee.toNumber(),
        electricityFee: input.electricityFee?.toNumber() ?? null,
    };
}

export function mapToDeletedAnnualFee(
    input: Awaited<ReturnType<typeof annualFeesRepository.delete>>
): DeletedAnnualFeeResponse {
    return {
        id: input.id,
    };
}
