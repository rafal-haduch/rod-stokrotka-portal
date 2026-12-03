import { getServerSession } from 'next-auth';

import { authOptions } from './auth-options';

/**
 * Wraps `getServerSession()` and returns the current user's session data, or `null` if no user is signed in.
 * Use in server layouts, pages that query user-specific data, and Server Actions.
 */
export async function getUserSession() {
    const session = await getServerSession(authOptions);
    return session?.user ?? null;
}
