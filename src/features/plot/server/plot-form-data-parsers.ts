import { validateId } from '@/server/helpers/validate-id';

import { validatePlotArea, validatePlotNumber } from '@/features/plot/server/plot-validations';

// --- Create Plot ---

export interface CreatePlotInput {
    number: string;
    area: number | null;
}
/** Parses and validates form data for plot creation. */
export function parseCreatePlotInput(formData: FormData): CreatePlotInput {
    const numberRow = formData.get('plotNumber');
    const areaRaw = formData.get('plotArea');

    const number = validatePlotNumber(numberRow);
    const area = validatePlotArea(areaRaw);

    return {
        number,
        area,
    };
}

// --- Update Plot ---

export interface UpdatePlotInput {
    id: number;
    plotNumber: string;
    area: number | null;
}

/** Parses and validates form data for plot updates. */
export function parseUpdatePlotInput(formData: FormData): UpdatePlotInput {
    const idRaw = formData.get('id');
    const plotNumberRaw = formData.get('plotNumber');
    const areaRaw = formData.get('plotArea');

    const id = validateId(idRaw);
    const plotNumber = validatePlotNumber(plotNumberRaw);
    const area = validatePlotArea(areaRaw);

    return {
        id,
        plotNumber,
        area,
    };
}

// --- Delete Plot ---

export interface DeletePlotInput {
    id: number;
}

/** Parses and validates form data for plot deletion. */
export function parseDeletePlotInput(formData: FormData): DeletePlotInput {
    const idRaw = formData.get('id');

    const id = validateId(idRaw);

    return {
        id,
    };
}
