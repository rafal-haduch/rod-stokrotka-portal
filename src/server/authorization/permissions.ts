import { UserRole } from '@prisma/client';

type Permission =
    | 'CREATE_USER'
    | 'READ_USER'
    | 'UPDATE_USER'
    | 'DELETE_USER'
    | 'CREATE_PLOT'
    | 'READ_PLOT'
    | 'UPDATE_PLOT'
    | 'DELETE_PLOT'
    | 'CREATE_FEE'
    | 'READ_FEE'
    | 'UPDATE_FEE'
    | 'DELETE_FEE'
    | 'CREATE_PAYMENT'
    | 'READ_PAYMENT'
    | 'UPDATE_PAYMENT'
    | 'DELETE_PAYMENT';

export const PERMISSIONS: Record<Permission, UserRole[]> = {
    CREATE_USER: [
        UserRole.ADMIN,
        UserRole.PRESIDENT,
        UserRole.DEPUTY_PRESIDENT,
        UserRole.SECRETARY,
    ],
    READ_USER: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT, UserRole.SECRETARY],
    UPDATE_USER: [
        UserRole.ADMIN,
        UserRole.PRESIDENT,
        UserRole.DEPUTY_PRESIDENT,
        UserRole.SECRETARY,
    ],
    DELETE_USER: [
        UserRole.ADMIN,
        UserRole.PRESIDENT,
        UserRole.DEPUTY_PRESIDENT,
        UserRole.SECRETARY,
    ],

    CREATE_PLOT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    READ_PLOT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    UPDATE_PLOT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    DELETE_PLOT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],

    CREATE_FEE: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    READ_FEE: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    UPDATE_FEE: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    DELETE_FEE: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],

    CREATE_PAYMENT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    READ_PAYMENT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    UPDATE_PAYMENT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
    DELETE_PAYMENT: [UserRole.ADMIN, UserRole.PRESIDENT, UserRole.DEPUTY_PRESIDENT],
};

export const PERMISSION_KEYS = Object.fromEntries(
    Object.keys(PERMISSIONS).map((key) => [key, key])
) as { [K in keyof typeof PERMISSIONS]: K };

/**
 * Checks whether the specified role has the permissions to perform the given action
 */
export function canPerform(role: UserRole, permission: Permission): boolean {
    return PERMISSIONS[permission].includes(role);
}

const ADMIN_OR_BOARD_ROLES: UserRole[] = [
    UserRole.ADMIN,
    UserRole.PRESIDENT,
    UserRole.DEPUTY_PRESIDENT,
    UserRole.SECRETARY,
    UserRole.TREASURER,
    UserRole.BOARD_MEMBER,
] as const;

/**
 * Checks whether the specified role has administrative or management-level permissions.
 */
export function isAdminOrBoard(role: UserRole): boolean {
    return ADMIN_OR_BOARD_ROLES.includes(role);
}
