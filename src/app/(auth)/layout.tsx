import type { ReactNode } from 'react';

import { requireSession } from '@/server/authorization/require-session';

export default async function AuthLayout({ children }: { children: ReactNode }) {
    await requireSession();

    return <>{children}</>;
}
