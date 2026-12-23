import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { UserRole } from '@prisma/client';

import { ROUTES } from '@/config/routes';
import { getUserSession } from '@/lib/next-auth/get-user-session';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

//TODO: Improve the verification condition that checks the session.

interface AuthenticatedUser {
    id: number;
    role: UserRole;
}

/**
 * Requires an authenticated user and returns their ID and role, or redirects to the sign-in page.
 *
 * Use only in Next.js routing code such as `page.tsx` and `layout.tsx`, where redirecting is
 * the intended response to a missing session. For server-side API functions and Server Actions,
 * use {@link requireSessionOrThrow} so a missing session becomes a `DomainError` instead.
 */
export const requireSessionOrRedirect = cache(async (): Promise<AuthenticatedUser> => {
    const session = await getUserSession();

    if (!session || typeof session.id !== 'number' || !session.role) {
        redirect(ROUTES.SIGN_IN.path);
    }

    return {
        id: session.id,
        role: session.role,
    };
});

/**
 * Requires an authenticated user and returns their ID and role, or throws a `DomainError`
 * with `ErrorCode.NO_SESSION` when no valid session exists.
 *
 * Use in server-side API functions and Server Actions, where authentication failures should
 * be handled as application errors rather than Next.js redirects. For Next.js routing code
 * such as `page.tsx` and `layout.tsx`, use {@link requireSessionOrRedirect} instead.
 */
export const requireSessionOrThrow = cache(async (): Promise<AuthenticatedUser> => {
    const session = await getUserSession();

    if (!session || typeof session.id !== 'number' || !session.role) {
        throw new DomainError(ErrorCode.NO_SESSION);
    }

    return { id: session.id, role: session.role };
});
