import { UserRole } from '@prisma/client';

import { PlotsAssignedToUser } from '@/features/user/domain/user-types';

/** User profile data for display in the UI. */
export interface UserProfile extends PlotsAssignedToUser {
    firstName: string;
    lastName: string;
    role: UserRole;
    memberSince: Date | null;
    createdAt: Date;
}

/** User account details for display in the UI in the management panel. */
export interface UserDetails extends PlotsAssignedToUser {
    id: number;
    firstName: string;
    lastName: string;
    role: UserRole;
    lastVisit: Date | null;
    memberSince: Date | null;
    createdAt: Date;
}
