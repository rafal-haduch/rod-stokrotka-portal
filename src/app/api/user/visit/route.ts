import { revalidateTag } from 'next/cache';

import { getUserSession } from '@/lib/next-auth/get-user-session';

import { userRepository } from '@/features/user/infrastructure/user-repository';

export async function POST() {
    const session = await getUserSession();

    if (!session?.id) {
        return new Response(null, { status: 401 });
    }

    await userRepository.markVisitOnDate(session.id, new Date());

    // NOTE: The users table in the management panel displays the lastVisit value.
    revalidateTag('users');

    return new Response(null, { status: 204 });
}
