import { UserRole } from '@prisma/client';

export type DomainAsset = 'PANEL_USERS' | 'PANEL_PLOTS' | 'PANEL_FEES' | 'PANEL_PAYMENTS';

export const ACCESS: Record<DomainAsset, UserRole[]> = {
    PANEL_USERS: [
        UserRole.ADMIN,
        UserRole.PRESIDENT,
        UserRole.DEPUTY_PRESIDENT,
        UserRole.SECRETARY,
    ],
    PANEL_PLOTS: [
        UserRole.ADMIN,
        UserRole.PRESIDENT,
        UserRole.DEPUTY_PRESIDENT,
        UserRole.SECRETARY,
    ],
    PANEL_FEES: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT, UserRole.SECRETARY],
    PANEL_PAYMENTS: [
        UserRole.ADMIN,
        UserRole.PRESIDENT,
        UserRole.DEPUTY_PRESIDENT,
        UserRole.SECRETARY,
    ],
};

export const ACCESS_KEYS = Object.fromEntries(Object.keys(ACCESS).map((key) => [key, key])) as {
    [K in keyof typeof ACCESS]: K;
};

/**
 * Checks whether a specific role has access to a given portion of domain resources
 */
export function hasAccess(role: UserRole, to: DomainAsset): boolean {
    return ACCESS[to].includes(role);
}
