import { UserRole } from '@prisma/client';

export function getAssignableUserRoles(actorRole: UserRole): UserRole[] {
    return Object.values(UserRole).filter(
        (role) => role !== UserRole.ADMIN || actorRole === UserRole.ADMIN
    );
}
