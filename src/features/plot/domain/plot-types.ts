import { PlotRole } from '@prisma/client';

/** Represents a plot with minimal information needed for UI display or assignment to a user. */
export interface PlotMinimalReference {
    id: number;
    number: string;
}

/** Options for available plots that can be assigned to a user for a component that supports this functionality. */
export interface ComponentWithPlotOptionsProps {
    plotOptions: PlotMinimalReference[];
}

/** Represents a single assignment of a plot to a user with a specific assignment role. */
export interface AssignmentPlotToUser {
    role: PlotRole;
    plot: PlotMinimalReference;
}
