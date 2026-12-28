import { SEO } from '@/config/seo';

import PlotsTableSection from '@/app/(auth)/panel/dzialki/_components/plots-table-section';

import { getPlotDetailsList } from '@/features/plot/server/queries/get-plot-details-list';

export const metadata = SEO.PANEL_PLOTS;

export default async function PlotsPanelPage() {
    const plotDetailsList = await getPlotDetailsList();

    return <PlotsTableSection plotDetailsList={plotDetailsList} />;
}
