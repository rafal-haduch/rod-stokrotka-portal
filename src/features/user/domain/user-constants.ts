import { UserRole } from '@prisma/client';

/** Roles selectable when creating or editing users in UI. */
export const ASSIGNABLE_USER_ROLES = Object.values(UserRole).filter(
    (role) => role !== UserRole.ADMIN
);
