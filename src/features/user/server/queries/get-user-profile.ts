import 'server-only';

import { requireSessionOrThrow } from '@/server/authorization/require-session';

import { GetUserProfileResponse } from '@/features/user/server/user-api-responses';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { mapToUserProfile } from '@/features/user/server/user-mapper';

/** Returns profile data from database for the logged-in user */
export async function getUserProfile(): Promise<GetUserProfileResponse | null> {
    const session = await requireSessionOrThrow();

    const result = await userRepository.findUserProfileById(session.id);
    if (!result) return null;

    return mapToUserProfile(result);
}
