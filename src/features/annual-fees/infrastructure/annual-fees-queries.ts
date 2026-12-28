import { Prisma } from '@prisma/client';

/** Fields needed for annual fee rows shown in the management panel. */
export const selectAnnualFeesDetails = Prisma.validator<Prisma.FeeDefaultArgs>()({
    select: {
        id: true,
        year: true,
        payerNamesSnapshot: true,
        isExemptFromObligationToPay: true,
        plotAreaFee: true,
        wasteFee: true,
        membershipFee: true,
        electricityFee: true,
        plot: { select: { id: true, number: true } },
    },
});

export type AnnualFeesDetailsListFromDb = Prisma.FeeGetPayload<typeof selectAnnualFeesDetails>[];
