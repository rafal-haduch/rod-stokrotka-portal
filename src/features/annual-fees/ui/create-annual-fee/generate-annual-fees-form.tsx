interface GenerateAnnualFeesFormProps {
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    errorMsg: string | null;
    mode?: 'generate' | 'complete';
}

export default function GenerateAnnualFeesForm({
    onSubmit,
    loading,
    errorMsg,
    mode = 'generate',
}: GenerateAnnualFeesFormProps) {
    const actionLabel = mode === 'complete' ? 'Uzupełnij listę' : 'Wygeneruj listę';
    return (
        <form onSubmit={onSubmit} aria-busy={loading} className="w-full">
            <h2
                id="generate-annual-fees-title"
                className="mb-5 px-6 text-center text-lg font-semibold sm:text-xl"
            >
                {mode === 'complete'
                    ? 'Uzupełnij listę opłat rocznych'
                    : 'Wygeneruj listę opłat rocznych'}
            </h2>
            <fieldset
                disabled={loading}
                className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-[12rem_minmax(0,1fr)]"
            >
                <legend className="sr-only">Parametry naliczania opłat</legend>
                {/* --- Year --- */}
                <label
                    htmlFor="annual-fee-year"
                    className="text-sm font-medium sm:justify-self-end sm:pt-2"
                >
                    Rok
                </label>
                <input
                    id="annual-fee-year"
                    name="year"
                    type="number"
                    min="2000"
                    max="2100"
                    defaultValue={new Date().getFullYear()}
                    required
                    className="input-form"
                />
                {/* --- Rate Plot Area Fee --- */}
                <label
                    htmlFor="annual-fee-area-rate"
                    className="text-sm font-medium sm:justify-self-end sm:pt-2"
                >
                    Stawka za m² (zł)
                </label>
                <input
                    id="annual-fee-area-rate"
                    name="areaRate"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    className="input-form"
                />
                {/* --- Membership Fee --- */}
                <label
                    htmlFor="annual-fee-membership"
                    className="text-sm font-medium sm:justify-self-end sm:pt-2"
                >
                    Opłata członkowska (zł)
                </label>
                <input
                    id="annual-fee-membership"
                    name="membershipFee"
                    type="number"
                    min="0"
                    required
                    className="input-form"
                />
                {/* --- Waste Fee --- */}
                <label
                    htmlFor="annual-fee-waste"
                    className="text-sm font-medium sm:justify-self-end sm:pt-2"
                >
                    Wywóz śmieci (zł)
                </label>
                <input
                    id="annual-fee-waste"
                    name="wasteFee"
                    type="number"
                    min="0"
                    required
                    className="input-form"
                />
            </fieldset>

            <p className="text-foreground-muted mt-4 text-center text-xs sm:text-sm">
                Opłatę za prąd należy uzupełnić ręcznie po odczytaniu liczników. Pozostałe kwoty są
                wyliczane automatycznie przy generowaniu listy.
            </p>

            <div className="min-h-10 py-2 text-center" aria-live="polite" aria-atomic="true">
                {errorMsg && (
                    <p className="text-state-error text-sm" role="alert">
                        {errorMsg}
                    </p>
                )}
            </div>

            <div className="flex justify-center">
                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-lg btn-primary min-h-11 w-full sm:w-auto"
                >
                    {loading
                        ? mode === 'complete'
                            ? 'Uzupełnianie…'
                            : 'Generowanie…'
                        : actionLabel}
                </button>
            </div>
        </form>
    );
}
