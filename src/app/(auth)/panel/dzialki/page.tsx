import PlotsTableSection from '@/app/(auth)/panel/dzialki/_components/plots-table-section';
import { SEO } from '@/config/seo';

import { getPlotDetailsList } from '@/features/plot/server/queries/get-plot-details-list';

import { PlotsPanelView } from '@/features/plot/ui/plots-panel/plots-panel-view';

export const metadata = SEO.PANEL_PLOTS;

export default async function CMSPlotsPage() {
    const plotTableRows = await getPlotDetailsList();

    return <PlotsTableSection plotTableRows={plotTableRows} />;
}
