import { UserRole } from '@prisma/client';

import { UserProfile, UserAccountDetails } from '@/features/user/domain/user-read-models';
import { PlotsAssignedToUser } from '@/features/user/domain/user-types';

// --- For Queries ---

/** API contract representing data returned by the get user profile query. */
export interface GetUserProfileResponse extends UserProfile {}

/** API contract representing data returned by the get user table rows query. */
export type GetUserAccountDetailsListResponse = UserAccountDetails[];

// --- For Actions ---

/** API contract representing data returned by the create user action upon successful completion. */
export interface CreatedUserResponse extends PlotsAssignedToUser {
    id: number;
    firstName: string;
    lastName: string;
    role: UserRole;
    login: string;
    password: string;
    lastLogin: null;
    memberSince: Date | null;
    createdAt: Date;
}

/** API contract representing data returned by the update user action upon successful completion. */
export interface UpdatedUserResponse extends PlotsAssignedToUser {
    id: number;
    firstName: string;
    lastName: string;
    role: UserRole;
    lastLogin: Date | null;
    memberSince: Date | null;
    createdAt: Date;
}

/** API contract representing data returned by the delete user action upon successful completion. */
export interface DeletedUserResponse {
    id: number;
}
