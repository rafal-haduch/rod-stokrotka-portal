import { prisma } from '@/lib/prisma/prisma';
import {
    AnnualFeesDetailsListFromDb,
    selectAnnualFeesDetails,
} from '@/features/annual-fees/infrastructure/annual-fees-queries';

interface CreateAnnualFeeData {
    year: number;
    plotId: number;
    payerNames: string;
    plotAreaFee: number;
    membershipFee: number;
    wasteFee: number;
    electricityFee: number | null;
    isExemptFromObligationToPay: boolean;
}

interface UpdateAnnualFeeData {
    feeId: number;
    year: number;
    plotId: number;
    payerNames: string;
    plotAreaFee: number;
    membershipFee: number;
    wasteFee: number;
    electricityFee: number | null;
    isExemptFromObligationToPay: boolean;
}

interface DeleteAnnualFeeData {
    feeId: number;
}

interface GenerateAnnualFeeListData {
    plotId: number;
    year: number;
    plotAreaFee: number;
    wasteFee: number;
    membershipFee: number;
    electricityFee: number | null;
}

export const annualFeesRepository = {
    async create({
        year,
        plotId,
        payerNames,
        plotAreaFee,
        membershipFee,
        wasteFee,
        electricityFee,
        isExemptFromObligationToPay,
    }: CreateAnnualFeeData) {
        return prisma.fee.create({
            data: {
                year,
                plotId,
                payerNamesSnapshot: payerNames,
                plotAreaFee,
                membershipFee,
                wasteFee,
                electricityFee,
                isExemptFromObligationToPay,
            },
            include: { plot: { select: { id: true, number: true } } },
        });
    },

    async update({
        feeId,
        year,
        plotId,
        payerNames,
        plotAreaFee,
        membershipFee,
        wasteFee,
        electricityFee,
        isExemptFromObligationToPay,
    }: UpdateAnnualFeeData) {
        return prisma.fee.update({
            where: { id: feeId },
            data: {
                year,
                plotId,
                payerNamesSnapshot: payerNames,
                plotAreaFee,
                membershipFee,
                wasteFee,
                electricityFee,
                isExemptFromObligationToPay,
            },
            include: { plot: { select: { id: true, number: true } } },
        });
    },

    async delete({ feeId }: DeleteAnnualFeeData) {
        return prisma.fee.delete({
            where: { id: feeId },
        });
    },

    async findPlotsForAnnualFeesGeneration() {
        return prisma.plot.findMany({
            where: {
                deletedAt: null,
                isLeasable: true,
                members: {
                    some: {
                        user: {
                            is: {
                                deletedAt: null,
                            },
                        },
                    },
                },
            },
            select: {
                id: true,
                number: true,
                area: true,
                isConnectedToElectricityGrid: true,
                members: {
                    where: {
                        user: { deletedAt: null },
                    },
                    select: {
                        user: {
                            select: {
                                firstName: true,
                                lastName: true,
                            },
                        },
                    },
                },
            },
            orderBy: { number: 'asc' },
        });
    },

    async createMany(data: GenerateAnnualFeeListData[]) {
        return prisma.fee.createMany({ data });
    },

    async createManyMissing(data: GenerateAnnualFeeListData[]) {
        return prisma.fee.createMany({ data, skipDuplicates: true });
    },

    async findAllAnnualFeesDetails(): Promise<AnnualFeesDetailsListFromDb> {
        return prisma.fee.findMany({
            ...selectAnnualFeesDetails,
            where: { deletedAt: null },
            orderBy: [{ year: 'desc' }, { plot: { number: 'asc' } }],
        });
    },

    async findAvailablePlotsForAssignableFee() {
        return prisma.plot.findMany({
            where: {
                deletedAt: null,
                isLeasable: true,
                members: {
                    some: {
                        user: {
                            is: {
                                deletedAt: null,
                            },
                        },
                    },
                },
            },
            select: {
                id: true,
                number: true,
            },
            orderBy: {
                number: 'asc',
            },
        });
    },
};
