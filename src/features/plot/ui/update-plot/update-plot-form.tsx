'use client';

import { SaveIcon } from 'lucide-react';
import { useState } from 'react';

import { PlotDetails } from '@/features/plot/domain/plot-read-models';

interface UpdatePlotFormProps {
    plotData: PlotDetails;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    errorMsg: string | null;
}

export function UpdatePlotForm({ plotData, onSubmit, loading, errorMsg }: UpdatePlotFormProps) {
    const [isLeasable, setIsLeasable] = useState(plotData.isLeasable);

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
                        <span aria-hidden="true">*</span> Powierzchnia{' '}
                        <span className="sr-only">(wymagane)</span>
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
                        required
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Is Leasable --- */}
                    <label className="bg-theme-bg-primary border-surface-border hover:border-foreground-brand-primary-accent focus-within:ring-foreground-brand-primary-accent/40 flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors focus-within:ring-2 sm:col-span-2">
                        <input
                            id="isLeasable"
                            type="checkbox"
                            name="isLeasable"
                            value="true"
                            checked={isLeasable}
                            onChange={(event) => setIsLeasable(event.currentTarget.checked)}
                            className="h-5 w-5 shrink-0 accent-emerald-700"
                        />
                        <span className="flex flex-col">
                            <span className="font-medium">Działka przeznaczona do dzierżawy</span>
                        </span>
                    </label>
                    {/* --- Note --- */}
                    {!isLeasable && (
                        <div className="sm:col-span-2">
                            <label htmlFor="plotNote" className="mb-1 block text-sm font-medium">
                                Opis terenu wspólnego (opcjonalnie)
                            </label>
                            <input
                                id="plotNote"
                                type="text"
                                name="note"
                                defaultValue={plotData.note ?? ''}
                                maxLength={100}
                                placeholder="Np. Parking górny, dom działkowca"
                                className="input-form w-full min-w-0"
                            />
                            <p className="text-foreground-muted mt-1 text-xs">
                                Maksymalnie 100 znaków.
                            </p>
                        </div>
                    )}
                    {/* --- Is Connected To Electricity Grid --- */}
                    <label className="bg-theme-bg-primary border-surface-border hover:border-foreground-brand-primary-accent focus-within:ring-foreground-brand-primary-accent/40 flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors focus-within:ring-2 sm:col-span-2">
                        <input
                            id="isConnectedToElectricityGrid"
                            type="checkbox"
                            name="isConnectedToElectricityGrid"
                            value="true"
                            defaultChecked={plotData.isConnectedToElectricityGrid}
                            className="h-5 w-5 shrink-0 accent-emerald-700"
                        />
                        <span className="font-medium">Podłączona do sieci energetycznej</span>
                    </label>
                    {/* --- Is Owned By Association --- */}
                    <label className="bg-theme-bg-primary border-surface-border hover:border-foreground-brand-primary-accent focus-within:ring-foreground-brand-primary-accent/40 flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors focus-within:ring-2 sm:col-span-2">
                        <input
                            id="isOwnedByAssociation"
                            type="checkbox"
                            name="isOwnedByAssociation"
                            value="true"
                            defaultChecked={plotData.isOwnedByAssociation}
                            className="h-5 w-5 shrink-0 accent-emerald-700"
                        />
                        <span className="font-medium">Należy do stowarzyszenia</span>
                    </label>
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
