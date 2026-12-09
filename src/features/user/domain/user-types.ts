import { PlotMinimalReference } from '@/features/plot/domain/plot-read-models';

/** Plot identifiers grouped by the role of their assignment to a user. */
export interface PlotIdsAssignedToUser {
    leasePlotIds: number[];
    jointlyUsedPlotIds: number[];
}

/** Plot references grouped by the role of their assignment to a user. */
export interface PlotsAssignedToUser {
    leasePlots: PlotMinimalReference[];
    jointlyUsedPlots: PlotMinimalReference[];
}
