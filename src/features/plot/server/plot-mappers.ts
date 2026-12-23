import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import {
    CreatedPlotResponse,
    GetAvailablePlotOptionsResponse,
    GetPlotDetailsListResponse,
    UpdatedPlotResponse,
} from '@/features/plot/server/plot-api-responses';
import {
    AvailablePlotsListFromDb,
    PlotDetailsListFromDb,
} from '@/features/plot/infrastructure/plot-queries';

/** Maps the plot details query results (from database) to the client response. */
export function mapToPlotDetailsList(input: PlotDetailsListFromDb): GetPlotDetailsListResponse {
    return input.map((plot) => ({
        id: plot.id,
        number: plot.number,
        area: plot.area ? plot.area.toString() : null,
    }));
}

/** Maps the available plot options query results (from database) to the client response. */
export function mapToAvailablePlotOptions(
    input: AvailablePlotsListFromDb
): GetAvailablePlotOptionsResponse {
    return {
        plotOptions: input.map((plot) => ({
            id: plot.id,
            number: plot.number,
        })),
    };
}

/** Maps the created plot record from the database to the client response. */
export function mapToCreatedPlot(
    input: Awaited<ReturnType<typeof plotRepository.create>>
): CreatedPlotResponse {
    return {
        id: input.id,
        number: input.number,
        area: input.area ? input.area.toString() : null,
    };
}

/** Maps the updated plot record from the database to the client response. */
export function mapToUpdatedPlot(
    input: Awaited<ReturnType<typeof plotRepository.update>>
): UpdatedPlotResponse {
    return {
        id: input.id,
        number: input.number,
        area: input.area ? input.area.toString() : null,
    };
}
