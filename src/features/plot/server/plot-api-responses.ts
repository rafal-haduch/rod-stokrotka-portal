import { PlotDetails } from '@/features/plot/domain/plot-read-models';
import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

// --- For Queries ---

/** API contract representing data returned by the get available plot options query. */
export type GetAvailablePlotOptionsResponse = {
    plotOptions: PlotMinimalReference[];
};

/** API contract representing data returned by the get plot table rows query. */
export type GetPlotDetailsListResponse = PlotDetails[];

// --- For Actions ---

/** API contract representing data returned by the create plot action upon successful completion. */
export interface CreatedPlotResponse {
    id: number;
    number: string;
    area: string | null;
}

/** API contract representing data returned by the update plot  action upon successful completion. */
export interface UpdatedPlotResponse {
    id: number;
    number: string;
    area: string | null;
}

/** API contract representing data returned by the delete plot  action upon successful completion. */
export interface DeletedPlotResponse {
    id: number;
}
