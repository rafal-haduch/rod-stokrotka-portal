import { Prisma } from '@prisma/client';

/** Fields needed for plot details shown in the management panel. */
export const plotDetailsSelect = Prisma.validator<Prisma.PlotDefaultArgs>()({
    select: {
        id: true,
        number: true,
        area: true,
    },
});

/** Representing the result of query using  `plotDetailsSelect`. */
export type PlotDetailsListFromDb = Prisma.PlotGetPayload<typeof plotDetailsSelect>[];

/** Fields required for the list of available plots that can be assigned to users in the management panel. */
export const selectAvailablePlots = Prisma.validator<Prisma.PlotDefaultArgs>()({
    select: {
        id: true,
        number: true,
    },
});

/** Representing the result of query using  `selectAvailablePlots`. */
export type AvailablePlotsListFromDb = Prisma.PlotGetPayload<typeof selectAvailablePlots>[];
