import { prisma } from '@/lib/prisma/prisma';

import {
    AvailablePlotsListFromDb,
    PlotDetailsListFromDb,
    plotDetailsSelect,
    selectAvailablePlots,
} from '@/features/plot/infrastructure/plot-queries';

interface CreatePlotData {
    number: string;
    area: number | null;
}

interface UpdatePlotData {
    id: number;
    number: string;
    area: number | null;
}

export const plotRepository = {
    async create({ number, area }: CreatePlotData) {
        return prisma.plot.create({
            data: { number, area },
        });
    },

    async update({ id, number, area }: UpdatePlotData) {
        return prisma.plot.update({
            where: { id },
            data: { number, area },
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

    async findAvailablePlots(): Promise<AvailablePlotsListFromDb> {
        return prisma.plot.findMany({
            ...selectAvailablePlots,
            orderBy: { number: 'asc' },
        });
    },

    async findAllPlotDetails(): Promise<PlotDetailsListFromDb> {
        return prisma.plot.findMany(plotDetailsSelect);
    },
};
