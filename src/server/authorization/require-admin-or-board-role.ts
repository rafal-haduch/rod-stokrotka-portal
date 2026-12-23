import { redirect } from 'next/navigation';
import { UserRole } from '@prisma/client';

import { ROUTES } from '@/config/routes';
import { isAdminOrBoard } from '@/server/authorization/permissions';
import { DomainError } from '@/server/error/domain-error';
import { ErrorCode } from '@/server/error/error-codes';

/** Ensures the user has admin or board role. Redirects to profile if not. */
export function requireAdminOrBoardRoleOrRedirect(role: UserRole) {
    if (!isAdminOrBoard(role)) {
        redirect(ROUTES.MY_ACCOUNT.path);
    }
}

/** Ensures the user has admin or board role. Throw `DomainError` with `ErrorCode.NO_SESSION` if not. */
export function requireAdminOrBoardRoleOrThrow(role: UserRole) {
    if (!isAdminOrBoard(role)) {
        throw new DomainError(ErrorCode.NO_PERMISSION);
    }
}
