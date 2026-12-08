import { UserRole } from '@prisma/client';

import { PlotMinimalReference } from '@/features/plot/domain/plot-read-models';

export interface UserBase {
    id: number;
    firstName: string;
    lastName: string;
    role: UserRole;
}

export interface PlotIdsAssignedToUser {
    leasePlotIds: number[];
    jointlyUsedPlotIds: number[];
}

export interface PlotsAssignedToUser {
    leasePlots: PlotMinimalReference[];
    jointlyUsedPlots: PlotMinimalReference[];
}
