import { PencilIcon } from 'lucide-react';

import { getBooleanLabel } from '@/utils/format-boolean-label';
import { CRUDModalType } from '@/types/crud-modal';

import { PlotDetails } from '@/features/plot/domain/plot-read-models';
import { formatPlotCode } from '@/features/plot/domain/plot-utils';

interface PlotDetailsViewProps {
    plot: PlotDetails;
    onRequestEdit: (type: CRUDModalType, plot: PlotDetails) => void;
}

export function PlotDetailsView({ plot, onRequestEdit }: PlotDetailsViewProps) {
    return (
        <section className="mx-auto max-w-lg py-3">
            <h2 id="read-plot-details-title" className="mb-3 text-center text-lg font-semibold">
                Dane działki
            </h2>
            <dl className="divide-surface-border/40 border-surface-border divide-y rounded-2xl border-2 px-4 text-sm sm:px-5">
                <Field term="Numer:">{plot.number}</Field>
                <Field term="Kod:">{formatPlotCode(plot.number)}</Field>
                <Field term="Powierzchnia:">{plot.area}</Field>
                <Field term="Pod dzierżawę:">{getBooleanLabel(plot.isLeasable)}</Field>
                <Field term="Podłączona do sieci energetycznej:">
                    {getBooleanLabel(plot.isConnectedToElectricityGrid)}
                </Field>
                <Field term="Własność stowarzyszenia:">
                    {getBooleanLabel(plot.isOwnedByAssociation)}
                </Field>
                <Field term="Notatka:">
                    <p>{plot.note}</p>
                </Field>
            </dl>
            <button
                onClick={() => onRequestEdit('update', plot)}
                title="Edytuj dane wybranej działki"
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
