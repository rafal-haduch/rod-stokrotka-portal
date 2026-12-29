export interface AnnualFeeDetails {
    id: number;
    year: number;
    plotId: number;
    payerNames: string;
    isExemptFromObligationToPay: boolean;
    plotAreaFee: number;
    membershipFee: number;
    wasteFee: number;
    electricityFee: number | null;
}
