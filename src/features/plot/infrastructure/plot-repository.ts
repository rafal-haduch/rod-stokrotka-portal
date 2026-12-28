import { prisma } from '@/lib/prisma/prisma';

import {
    AvailablePlotsListFromDb,
    PlotDetailsListFromDb,
    selectPlotDetails,
    selectAvailablePlots,
} from '@/features/plot/infrastructure/plot-queries';

interface CreatePlotData {
    number: string;
    area: number | null;
    isLeasable: boolean;
    note: string | null;
    isConnectedToElectricityGrid: boolean;
    isOwnedByAssociation: boolean;
}

interface UpdatePlotData {
    id: number;
    number: string;
    area: number | null;
    isLeasable: boolean;
    note: string | null;
    isConnectedToElectricityGrid: boolean;
    isOwnedByAssociation: boolean;
}

export const plotRepository = {
    async create({
        number,
        area,
        isLeasable,
        note,
        isConnectedToElectricityGrid,
        isOwnedByAssociation,
    }: CreatePlotData) {
        return prisma.plot.create({
            data: {
                number,
                area,
                isLeasable,
                note,
                isConnectedToElectricityGrid,
                isOwnedByAssociation,
            },
        });
    },

    async update({
        id,
        number,
        area,
        isLeasable,
        note,
        isConnectedToElectricityGrid,
        isOwnedByAssociation,
    }: UpdatePlotData) {
        return prisma.plot.update({
            where: { id },
            data: {
                number,
                area,
                isLeasable,
                note,
                isConnectedToElectricityGrid,
                isOwnedByAssociation,
            },
        });
    },

    async delete(id: number) {
        await prisma.$transaction(async (tx) => {
            await tx.userPlot.deleteMany({
                where: { plotId: id },
            });

            await tx.plot.delete({
                where: { id },
            });
        });
    },

    async findById(id: number) {
        return prisma.plot.findUnique({
            where: { id },
        });
    },

    async findMany() {
        return prisma.plot.findMany();
    },

    async findAvailablePlotsForAssignable(): Promise<AvailablePlotsListFromDb> {
        return prisma.plot.findMany({
            ...selectAvailablePlots,
            where: { isLeasable: true },
            orderBy: { number: 'asc' },
        });
    },

    async findAllPlotDetails(): Promise<PlotDetailsListFromDb> {
        return prisma.plot.findMany(selectPlotDetails);
    },

    async findUserNamesAssignedToPlotByPlotId(id: number) {
        return prisma.plot.findUnique({
            where: { id },
            select: {
                number: true,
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
        });
    },
};
