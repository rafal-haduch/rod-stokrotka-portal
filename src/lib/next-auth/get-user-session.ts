import { getServerSession } from 'next-auth';

import { authOptions } from './auth-options';

/** Wraps `getServerSession()` and returns the current user's session data, or `null` if no user is signed in. */
export async function getUserSession() {
    const session = await getServerSession(authOptions);
    return session?.user ?? null;
}
