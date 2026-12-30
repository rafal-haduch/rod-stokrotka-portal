import { Trash2Icon } from 'lucide-react';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';

interface DeleteAnnualFeeFormProps {
    annualFee: AnnualFeeDetails;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onCloseModal: () => void;
    loading: boolean;
    errorMsg: string | null;
}

export default function DeleteAnnualFeeForm({
    annualFee,
    onSubmit,
    onCloseModal,
    loading,
    errorMsg,
}: DeleteAnnualFeeFormProps) {
    return (
        <form onSubmit={onSubmit} aria-labelledby="delete-annual-fee-form-title">
            <fieldset className="w-full">
                <legend className="sr-only">Opłata roczna do usunięcia</legend>
                <input
                    id="id"
                    type="number"
                    name="id"
                    defaultValue={annualFee.id}
                    hidden
                    className="input-form w-full min-w-0"
                />
            </fieldset>

            <div className="min-h-10 py-2 text-center" aria-live="polite" aria-atomic="true">
                {errorMsg && (
                    <p className="text-state-error text-sm" role="alert">
                        {errorMsg}
                    </p>
                )}
            </div>

            <div className="flex flex-row items-center justify-evenly gap-4 sm:gap-0">
                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-md btn-danger-action cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? 'Usuwanie...' : 'Usuń'}
                    {<Trash2Icon aria-hidden="true" />}
                </button>
                <button
                    type="button"
                    onClick={onCloseModal}
                    className="btn btn-md btn-action-secondary"
                >
                    Anuluj
                </button>
            </div>
        </form>
    );
}
