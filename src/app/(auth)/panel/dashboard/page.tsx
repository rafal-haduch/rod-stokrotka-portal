import { SEO } from '@/config/seo';

import DashboardSection from '@/app/(auth)/panel/dashboard/_components/dashboard-section';

export const metadata = SEO.PANEL_DASHBOARD;

export default function DashboardPage() {
    return <DashboardSection />;
}
