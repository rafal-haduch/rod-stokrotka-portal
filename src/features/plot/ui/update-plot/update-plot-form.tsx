'use client';

import { SaveIcon } from 'lucide-react';

import { PlotDetails } from '@/features/plot/domain/plot-read-models';

interface UpdatePlotFormProps {
    plotData: PlotDetails;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    errorMsg: string | null;
}

export function UpdatePlotForm({ plotData, onSubmit, loading, errorMsg }: UpdatePlotFormProps) {
    return (
        <form
            onSubmit={onSubmit}
            aria-labelledby="edit-plot-form-heading"
            aria-busy={loading}
            className="w-full"
        >
            <h2
                id="edit-plot-form-heading"
                className="mb-5 px-6 text-center text-lg font-semibold sm:text-xl"
            >
                Edytuj dane działki
            </h2>

            <fieldset className="w-full">
                <legend className="sr-only">Edytuj dane działki</legend>
                {/* --- Plot Id --- */}
                <input type="hidden" name="id" value={plotData.id} />
                <div className="grid w-full grid-cols-1 items-start gap-x-4 gap-y-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-y-3">
                    {/* --- Plot Number --- */}
                    <label
                        htmlFor="plotNumber"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Numer{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="plotNumber"
                        type="text"
                        name="plotNumber"
                        defaultValue={plotData.number}
                        required
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Plot Area --- */}
                    <label
                        htmlFor="plotArea"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        Powierzchnia
                    </label>
                    <input
                        id="plotArea"
                        type="text"
                        name="plotArea"
                        defaultValue={
                            plotData.area !== null && plotData.area !== undefined
                                ? plotData.area
                                : ''
                        }
                        className="input-form w-full min-w-0"
                    />
                </div>
                {/* --- Info --- */}
                <p className="text-foreground-muted mt-4 text-center text-xs sm:text-sm">
                    <span aria-hidden="true">*</span> Pola wymagane
                </p>
                {/* --- Error --- */}
                <div className="min-h-10 py-2 text-center" aria-live="polite" aria-atomic="true">
                    {errorMsg && (
                        <p className="text-state-error text-sm" role="alert">
                            {errorMsg}
                        </p>
                    )}
                </div>
                {/* --- Submit Button --- */}
                <div className="flex justify-center">
                    <button
                        type="submit"
                        disabled={loading}
                        title="Zapisz wprowadzone dane działki"
                        className="btn btn-lg btn-primary min-h-11 w-full sm:w-auto"
                    >
                        {loading ? 'Zapisywanie…' : 'Zapisz'}
                        {!loading && <SaveIcon aria-hidden="true" />}
                    </button>
                </div>
            </fieldset>
        </form>
    );
}
