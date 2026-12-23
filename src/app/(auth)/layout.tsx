import type { ReactNode } from 'react';

import { requireSessionOrRedirect } from '@/server/authorization/require-session';

export default async function AuthLayout({ children }: { children: ReactNode }) {
    await requireSessionOrRedirect();

    return <>{children}</>;
}
