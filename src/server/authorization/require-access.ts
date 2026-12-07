import { UserRole } from '@prisma/client';
import { redirect } from 'next/navigation';

import { ROUTES } from '@/config/routes';

import { DomainAsset, hasAccess } from '@/server/authorization/access';

/**
 * Checks whether a specific role has access to a given part of the management panel.
 */
export function requireAccess(role: UserRole, to: DomainAsset) {
    if (!hasAccess(role, to)) {
        redirect(ROUTES.PANEL.path);
    }
}
