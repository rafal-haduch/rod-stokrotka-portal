/** Plot details for display in the UI in the management panel. */
export interface PlotDetails {
    id: number;
    number: string;
    area: string | null;
    isLeasable: boolean;
    isConnectedToElectricityGrid: boolean;
    isOwnedByAssociation: boolean;
    note: string | null;
}
