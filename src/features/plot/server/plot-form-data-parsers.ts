import { validateId } from '@/server/helpers/validate-id';

import {
    validatePlotArea,
    validatePlotNote,
    validatePlotNumber,
} from '@/features/plot/server/plot-validations';

// --- Create Plot ---

export interface CreatePlotInput {
    number: string;
    area: number | null;
    isLeasable: boolean;
    note: string | null;
    isConnectedToElectricityGrid: boolean;
    isOwnedByAssociation: boolean;
}

/** Parses and validates form data for plot creation. */
export function parseCreatePlotInput(formData: FormData): CreatePlotInput {
    const numberRow = formData.get('plotNumber');
    const areaRaw = formData.get('plotArea');

    const number = validatePlotNumber(numberRow);
    const area = validatePlotArea(areaRaw);
    const isLeasable = formData.get('isLeasable') === 'true';
    const note = isLeasable ? null : validatePlotNote(formData.get('note'));
    const isConnectedToElectricityGrid = formData.get('isConnectedToElectricityGrid') === 'true';
    const isOwnedByAssociation = formData.get('isOwnedByAssociation') === 'true';

    return {
        number,
        area,
        isLeasable,
        note,
        isConnectedToElectricityGrid,
        isOwnedByAssociation,
    };
}

// --- Update Plot ---

export interface UpdatePlotInput {
    id: number;
    plotNumber: string;
    area: number | null;
    isLeasable: boolean;
    note: string | null;
    isConnectedToElectricityGrid: boolean;
    isOwnedByAssociation: boolean;
}

/** Parses and validates form data for plot updates. */
export function parseUpdatePlotInput(formData: FormData): UpdatePlotInput {
    const idRaw = formData.get('id');
    const plotNumberRaw = formData.get('plotNumber');
    const areaRaw = formData.get('plotArea');

    const id = validateId(idRaw);
    const plotNumber = validatePlotNumber(plotNumberRaw);
    const area = validatePlotArea(areaRaw);
    const isLeasable = formData.get('isLeasable') === 'true';
    const note = isLeasable ? null : validatePlotNote(formData.get('note'));
    const isConnectedToElectricityGrid = formData.get('isConnectedToElectricityGrid') === 'true';
    const isOwnedByAssociation = formData.get('isOwnedByAssociation') === 'true';

    return {
        id,
        plotNumber,
        area,
        isLeasable,
        note,
        isConnectedToElectricityGrid,
        isOwnedByAssociation,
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
