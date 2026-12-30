import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

export interface AnnualFeeDetails {
    id: number;
    year: number;
    plot: PlotMinimalReference;
    payerNames: string;
    isExemptFromObligationToPay: boolean;
    plotAreaFee: number;
    membershipFee: number;
    wasteFee: number;
    electricityFee: number | null;
}
