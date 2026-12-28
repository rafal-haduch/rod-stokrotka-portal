import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';

/** API contract representing data returned by the get annual fees table rows query. */
export type GetAnnualFeesDetailsListResponse = AnnualFeeDetails[];

/** ... */
export interface CreatedAnnualFeeResponse extends AnnualFeeDetails {}

/** ... */
export interface UpdatedAnnualFeeResponse extends AnnualFeeDetails {}

/** ... */
export interface DeletedAnnualFeeResponse {
    id: number;
}
