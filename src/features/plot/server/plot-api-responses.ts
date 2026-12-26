import { PlotDetails } from '@/features/plot/domain/plot-read-models';
import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

// --- For Queries ---

/** API contract representing data returned by the get available plot options query. */
export type GetAvailablePlotListForAssignableResponse = {
    plotList: PlotMinimalReference[];
};

/** API contract representing data returned by the get plot table rows query. */
export type GetPlotDetailsListResponse = PlotDetails[];

// --- For Actions ---

/** API contract representing data returned by the create plot action upon successful completion. */
export type CreatedPlotResponse = PlotDetails;

/** API contract representing data returned by the update plot  action upon successful completion. */
export type UpdatedPlotResponse = PlotDetails;

/** API contract representing data returned by the delete plot  action upon successful completion. */
export interface DeletedPlotResponse {
    id: number;
}
