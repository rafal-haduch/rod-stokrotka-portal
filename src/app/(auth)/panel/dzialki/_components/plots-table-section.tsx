import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import DecorativeLine from '@/components/layout/decorative-line';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-types';
import { PlotDetails } from '@/features/plot/domain/plot-read-models';
import { PlotsPanelView } from '@/features/plot/ui/plots-panel/plots-panel-view';

interface PlotsTableSectionProps {
    plotTableRows: PlotDetails[];
}

export default function PlotsTableSection({ plotTableRows }: PlotsTableSectionProps) {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="plots-table-title">
            <h1 id="plots-table-title" className="h2">
                Tabela działek
            </h1>
            <DecorativeLine variant="forHeading" />

            <PlotsPanelView plotTableRows={plotTableRows} />
        </PageSection>
    );
}
