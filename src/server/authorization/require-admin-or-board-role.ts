import { ROUTES } from '@/config/routes';
import { isAdminOrBoard } from '@/server/authorization/permissions';
import { UserRole } from '@prisma/client';
import { redirect } from 'next/navigation';

/**
 * Ensures the user has admin or board role. Redirects to profile if not.
 * @param {UserRole} role - The role of the current user.
 */
export function requireAdminOrBoardRole(role: UserRole) {
    if (!isAdminOrBoard(role)) {
        redirect(ROUTES.MY_ACCOUNT.path);
    }
}
