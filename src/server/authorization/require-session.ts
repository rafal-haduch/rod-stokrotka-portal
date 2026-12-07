import { cache } from 'react';
import { redirect } from 'next/navigation';
import { UserRole } from '@prisma/client';

import { ROUTES } from '@/config/routes';

import { getUserSession } from '@/lib/next-auth/get-user-session';

export interface AuthenticatedUser {
    id: number;
    role: UserRole;
}

/**
 * Requires an authenticated user, redirecting to sign-in otherwise.
 * Returns the user's ID and role, the identity data needed for server-side access checks and actions.
 */
export const requireSession = cache(async (): Promise<AuthenticatedUser> => {
    const session = await getUserSession();

    if (!session || typeof session.id !== 'number' || !session.role) {
        redirect(ROUTES.SIGN_IN.path);
    }

    return {
        id: session.id,
        role: session.role,
    };
});
