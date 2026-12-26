import { plotRepository } from '@/features/plot/infrastructure/plot-repository';
import {
    CreatedPlotResponse,
    GetAvailablePlotListForAssignableResponse,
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
        isLeasable: plot.isLeasable,
        isConnectedToElectricityGrid: plot.isConnectedToElectricityGrid,
        isOwnedByAssociation: plot.isOwnedByAssociation,
        note: plot.note,
    }));
}

/** Maps the available plot list for assignable query results (from database) to the client response. */
export function mapToAvailablePlotListForAssignable(
    input: AvailablePlotsListFromDb
): GetAvailablePlotListForAssignableResponse {
    return {
        plotList: input.map((plot) => ({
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
        isLeasable: input.isLeasable,
        isConnectedToElectricityGrid: input.isConnectedToElectricityGrid,
        isOwnedByAssociation: input.isOwnedByAssociation,
        note: input.note,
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
        isLeasable: input.isLeasable,
        isConnectedToElectricityGrid: input.isConnectedToElectricityGrid,
        isOwnedByAssociation: input.isOwnedByAssociation,
        note: input.note,
    };
}
