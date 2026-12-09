import { UserRole } from '@prisma/client';

const USER_ROLE_LABELS: Record<UserRole, string> = {
    [UserRole.ADMIN]: 'Administrator',
    [UserRole.PRESIDENT]: 'Prezes',
    [UserRole.DEPUTY_PRESIDENT]: 'Zastępca Prezesa',
    [UserRole.SECRETARY]: 'Sekretarz',
    [UserRole.TREASURER]: 'Skarbnik',
    [UserRole.BOARD_MEMBER]: 'Członek Zarządu',
    [UserRole.ALLOTMENT_GARDENER]: 'Działkowiec',
};

/** Returns the Polish label for a user role to the UI. */
export function getUserRoleLabel(role: UserRole | null | undefined): string {
    if (!role) return '-';

    return USER_ROLE_LABELS[role];
}
