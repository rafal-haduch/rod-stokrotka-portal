import { Metadata } from 'next';

import { requireAdminOrBoardRole, requireSession } from '@/server/authorization/require-session';

import { CMSPanelHeader } from '@/app/(auth)/panel/_components/cms-panel-header';

export const metadata: Metadata = {
    title: 'Panel zarządzania',
    robots: 'noindex, nofollow',
};

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
    const session = await requireSession();
    requireAdminOrBoardRole(session.role);

    return (
        <>
            <CMSPanelHeader />
            <main className="max-w-8xl mx-auto min-h-screen">{children}</main>
        </>
    );
}
