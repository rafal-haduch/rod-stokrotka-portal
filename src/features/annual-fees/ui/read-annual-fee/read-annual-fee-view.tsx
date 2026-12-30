import { PencilIcon } from 'lucide-react';

import { getBooleanLabel } from '@/utils/format-boolean-label';
import { formatPrice } from '@/utils/format-price-pln';
import { CRUDModalType } from '@/types/crud-modal';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';

interface ReadAnnualFeeViewProps {
    annualFee: AnnualFeeDetails;
    onRequestEdit: (type: CRUDModalType, annualFee: AnnualFeeDetails) => void;
}

export default function ReadAnnualFeeView({ annualFee, onRequestEdit }: ReadAnnualFeeViewProps) {
    console.log(
        annualFee.plotAreaFee +
            annualFee.wasteFee +
            annualFee.membershipFee +
            (annualFee.electricityFee ?? 0)
    );
    return (
        <section className="mx-auto max-w-lg py-3">
            <h2 id="read-user-details-heading" className="mb-3 text-center text-lg font-semibold">
                Szczegóły opłaty rocznej
            </h2>

            <dl className="divide-surface-border/40 border-surface-border divide-y rounded-2xl border-2 px-4 text-sm sm:px-5">
                <Field term="Opłata za rok:">{annualFee.year}</Field>
                <Field term="Numer działki:">{annualFee.plot.number}</Field>
                <Field term="Przypisani płatnicy:">{annualFee.payerNames}</Field>
                <Field term="Zwolniona z obowiązku do zapłaty:">
                    {getBooleanLabel(annualFee.isExemptFromObligationToPay)}
                </Field>
                <Field term="Opłata za działkę:">{formatPrice(annualFee.plotAreaFee)}</Field>
                <Field term="Opłata członkowska:">{formatPrice(annualFee.membershipFee)}</Field>
                <Field term="Opłata za odpady:">{formatPrice(annualFee.wasteFee)}</Field>
                <Field term="Opłata za prąd:">
                    {annualFee.electricityFee ? formatPrice(annualFee.electricityFee) : ''}
                </Field>
                <Field term="Kwota całościowa:">
                    {formatPrice(
                        annualFee.plotAreaFee +
                            annualFee.membershipFee +
                            annualFee.wasteFee +
                            (annualFee.electricityFee ?? 0)
                    )}
                </Field>
            </dl>

            <button
                onClick={() => onRequestEdit('update', annualFee)}
                title="Edytuj dane wybranej opłaty"
                className="btn btn-md btn-primary mx-auto mt-4 md:hidden"
            >
                Edytuj dane <PencilIcon aria-hidden="true" />
            </button>
        </section>
    );
}

function Field({ term, children }: { term: string; children: React.ReactNode }) {
    return (
        <div className="grid gap-1 py-2 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-3">
            <dt className="text-foreground-muted">{term}</dt>
            <dd className="text-theme-txt-secondary text-base">{children}</dd>
        </div>
    );
}
