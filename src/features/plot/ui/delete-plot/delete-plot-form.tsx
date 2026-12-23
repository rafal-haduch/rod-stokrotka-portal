'use client';

import { PlotDetails } from '@/features/plot/domain/plot-read-models';

interface DeletePlotFormProps {
    plot: PlotDetails;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onCloseModal: () => void;
    loading: boolean;
    errorMsg: string | null;
}

export function DeletePlotForm({
    plot,
    onSubmit,
    onCloseModal,
    loading,
    errorMsg,
}: DeletePlotFormProps) {
    return (
        <form onSubmit={onSubmit} aria-labelledby="delete-plot-form-heading">
            <input type="hidden" name="id" value={plot.id}></input>
            {errorMsg && (
                <p role="alert" className="text-state-error mb-4 text-center">
                    {errorMsg}
                </p>
            )}
            <div className="flex flex-row items-center justify-evenly gap-4 sm:gap-0">
                <button type="submit" disabled={loading} className="btn btn-md btn-danger-action">
                    Usuń działkę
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
