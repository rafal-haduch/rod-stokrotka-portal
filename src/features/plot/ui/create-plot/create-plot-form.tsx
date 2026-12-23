'use client';

import { CirclePlusIcon } from 'lucide-react';

interface CreatePlotFormProps {
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    errorMsg: string | null;
}

export function CreatePlotForm({ onSubmit, loading, errorMsg }: CreatePlotFormProps) {
    return (
        <form
            onSubmit={onSubmit}
            aria-labelledby="create-plot-form-heading"
            aria-busy={loading}
            className="w-full"
        >
            <h2
                id="create-plot-form-heading"
                className="mb-5 px-6 text-center text-lg font-semibold sm:text-xl"
            >
                Dodaj nową działkę
            </h2>

            <fieldset className="flex flex-col gap-3">
                <legend className="sr-only">Dane nowej działki wprowadzanej do systemu</legend>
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
                        className="input-form w-full min-w-0"
                    />
                </div>
            </fieldset>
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
            <div className="col-span-4 flex justify-center gap-14">
                <button
                    type="submit"
                    title="Dodaj nową dzialkę"
                    disabled={loading}
                    className="btn btn-lg btn-primary min-h-11 w-full sm:w-auto"
                >
                    {loading ? 'Dodawanie…' : 'Dodaj'}
                    <CirclePlusIcon aria-hidden="true" />
                </button>
            </div>
        </form>
    );
}
