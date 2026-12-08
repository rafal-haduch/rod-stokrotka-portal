import { requireSession } from '@/server/authorization/require-session';
import { requireAdminOrBoardRole } from '@/server/authorization/require-admin-or-board-role';

import { PanelNav } from '@/app/(auth)/panel/_components/panel-nav';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
    const session = await requireSession();

    requireAdminOrBoardRole(session.role);

    return (
        <div className="flex flex-col justify-center md:flex-row">
            <PanelNav />
            <main className="min-h-screen w-full max-w-7xl">{children}</main>
        </div>
    );
}
