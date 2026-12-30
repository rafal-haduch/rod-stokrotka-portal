import { SaveIcon } from 'lucide-react';

import { PlotMinimalReference } from '@/features/plot/domain/plot-types';
import { PlotSelect } from '@/features/plot/ui/plot-select';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';

interface UpdateAnnualFeeFormProps {
    annualFee: AnnualFeeDetails;
    plotsWhichFeeCanBeAssigned: PlotMinimalReference[];
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    errorMsg: string | null;
}

export default function UpdateAnnualFeeForm({
    annualFee,
    plotsWhichFeeCanBeAssigned,
    onSubmit,
    loading,
    errorMsg,
}: UpdateAnnualFeeFormProps) {
    return (
        <form onSubmit={onSubmit} aria-labelledby="update-annual-fee-form-title">
            <h2
                id="update-annual-fee-form-title"
                className="mb-5 px-6 text-center text-lg font-semibold sm:text-xl"
            >
                Edytuj opłatę roczną
            </h2>

            <fieldset className="w-full">
                <legend className="sr-only">Dane opłaty rocznej możliwe do zmiany</legend>
                <div className="grid w-full grid-cols-1 items-start gap-x-4 gap-y-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-y-3">
                    <input
                        id="id"
                        type="number"
                        name="id"
                        defaultValue={annualFee.id}
                        hidden
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Year --- */}
                    <label
                        htmlFor="year"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Rok{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="year"
                        type="number"
                        name="year"
                        defaultValue={annualFee.year}
                        required
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Plot --- */}
                    <label
                        htmlFor="plotId"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Działka{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <PlotSelect
                        id="plotId"
                        name="plotId"
                        options={plotsWhichFeeCanBeAssigned}
                        defaultValue={annualFee.plot.id}
                        required
                    />
                    {/* --- Payer Names --- */}
                    <label
                        htmlFor="payerNames"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Płatnicy{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="payerNames"
                        type="text"
                        name="payerNames"
                        defaultValue={annualFee.payerNames}
                        required
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Plot Area Fee --- */}
                    <label
                        htmlFor="plotAreaFee"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Opłata za działkę{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="plotAreaFee"
                        type="number"
                        name="plotAreaFee"
                        defaultValue={annualFee.plotAreaFee}
                        required
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Membership Fee --- */}
                    <label
                        htmlFor="membershipFee"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Opłata członkowska{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="membershipFee"
                        type="number"
                        name="membershipFee"
                        defaultValue={annualFee.membershipFee}
                        required
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Waste Fee --- */}
                    <label
                        htmlFor="wasteFee"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Opłata za odpady{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="wasteFee"
                        type="number"
                        name="wasteFee"
                        defaultValue={annualFee.wasteFee}
                        required
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Electricty Fee --- */}
                    <label
                        htmlFor="electricityFee"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        Opłata za prąd
                    </label>
                    <input
                        id="electricityFee"
                        type="number"
                        name="electricityFee"
                        defaultValue={
                            annualFee.electricityFee ? annualFee.electricityFee : undefined
                        }
                        className="input-form w-full min-w-0"
                    />
                    <label className="bg-theme-bg-primary border-surface-border hover:border-foreground-brand-primary-accent focus-within:ring-foreground-brand-primary-accent/40 flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors focus-within:ring-2 sm:col-span-2">
                        <input
                            id="isExemptFromObligationToPay"
                            type="checkbox"
                            defaultChecked={annualFee.isExemptFromObligationToPay}
                            name="isExemptFromObligationToPay"
                            className="h-5 w-5 shrink-0 accent-emerald-700"
                        />
                        <span className="flex flex-col">
                            <span className="font-medium">Zwolniona z obowiązku do zapłaty</span>
                        </span>
                    </label>
                </div>
            </fieldset>

            <p className="text-foreground-muted mt-4 text-center text-xs sm:text-sm">
                <span aria-hidden="true">*</span> Pola wymagane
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
                    className="btn btn-lg btn-primary min-h-11 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                    {loading ? 'Zapisywanie...' : 'Zapisz'}
                    {<SaveIcon aria-hidden="true" />}
                </button>
            </div>
        </form>
    );
}
