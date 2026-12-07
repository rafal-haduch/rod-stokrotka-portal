import type { ReactNode } from 'react';

import { requireSession } from '@/server/authorization/require-session';

//REVIEW:
export const dynamic = 'force-dynamic';

export default async function LoggedLayout({ children }: { children: ReactNode }) {
    await requireSession();

    return <>{children}</>;
}
