import { redirect } from 'next/navigation';
import { UserRole } from '@prisma/client';

import { ROUTES } from '@/config/routes';
import { getUserSession } from '@/shared/lib/next-auth/get-user-session';
import { isAdminOrBoard } from '@/shared/auth/is-admin-or-board';

export interface AuthenticatedUser {
    id: number;
    role: UserRole;
}

/**
 * Requires an authenticated user, redirecting to sign-in otherwise.
 * Returns the user's ID and role, the identity data needed for server-side access checks and actions.
 */
export async function requireSession(): Promise<AuthenticatedUser> {
    const session = await getUserSession();

    if (!session || typeof session.id !== 'number' || !session.role) {
        redirect(ROUTES.SIGN_IN.path);
    }

    return {
        id: session.id,
        role: session.role,
    };
}

/**
 * Ensures the user has admin or board role. Redirects to profile if not.
 * @param {UserRole} role - The role of the current user.
 */
export function requireAdminOrBoardRole(role: UserRole) {
    if (!isAdminOrBoard(role)) {
        redirect(ROUTES.MY_ACCOUNT.path);
    }
}
