import { SEO } from '@/config/seo';

import WelcomeSection from '@/app/(auth)/panel/_components/welcome-section';

export const metadata = SEO.PANEL;

export default function PanelPage() {
    return <WelcomeSection />;
}
