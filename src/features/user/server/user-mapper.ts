import { PlotRole } from '@prisma/client';

import { CreateUserData, UpdateUserData } from '@/features/user/contracts/user-api-contracts';
import {
    UserProfileFromDb,
    UserTableRowsFromDb,
} from '@/features/user/infrastructure/user-db-types';
import { UserProfile, UserTableRow } from '@/features/user/domain/user-read-models';
import { userRepository } from '@/features/user/infrastructure/user-repository';
import { PlotMinimalReference } from '@/features/plot/domain/plot-read-models';
import { PlotsAssignedToUser } from '@/features/user/domain/user-types';
import { AssignmentPlotToUser } from '@/features/plot/domain/plot-db-types';

/**
 * Helper mapper maps raw plot relations from the database into a structured UserPlotAssignment.
 *
 * Combines owned plots and plot memberships, and splits them into
 * owned, co-owned, and used plot collections based on their roles.
 */
export function mapUserPlotsAssignment(
    plotMembershipsDb: AssignmentPlotToUser[]
): PlotsAssignedToUser {
    return {
        leasePlots: plotMembershipsDb
            .filter((m) => m.role === PlotRole.LESSEE)
            .map((m) => ({ id: m.plot.id, number: m.plot.number })),
        jointlyUsedPlots: plotMembershipsDb
            .filter((m) => m.role === PlotRole.CO_USER)
            .map((m) => ({ id: m.plot.id, number: m.plot.number })),
    };
}

/**
 * Maps a row user entity with plots from database to a user profile read model.
 */
export function mapToUserProfile(input: UserProfileFromDb): UserProfile {
    return {
        id: input.id,
        firstName: input.firstName,
        lastName: input.lastName,
        role: input.role,
        login: input.login,
        createdAt: input.createdAt,
    };
}

/**
 * Maps a row collection of users with plots from database to CMS user table rows read model.
 */
export function mapToUserTableRows(input: UserTableRowsFromDb): UserTableRow[] {
    return input.map((userRow) => ({
        id: userRow.id,
        firstName: userRow.firstName,
        lastName: userRow.lastName,
        role: userRow.role,
        createdAt: userRow.createdAt,
        lastLogin: userRow.lastLogin,
        memberSince: userRow.memberSince,
        plots: userRow.plotMemberships.length,
        ...mapUserPlotsAssignment(userRow.plotMemberships),
    }));
}

/**
 * Maps raw user entity returned from `create` action to CreateUserData contract.
 */
export function mapToCreatedUserData(
    input: Awaited<ReturnType<typeof userRepository.create>>,
    password: string
): CreateUserData {
    return {
        id: input.id,
        firstName: input.firstName,
        lastName: input.lastName,
        role: input.role,
        memberSince: input.memberSince,
        login: input.login,
        password: password,
        createdAt: input.createdAt,
        lastLogin: null,
        ...mapUserPlotsAssignment(input.plotMemberships),
    };
}

/**
 * Maps raw user entity returned from `update` action to UpdateUserData contract.
 */
export function mapToUpdatedUserData(
    input: Awaited<ReturnType<typeof userRepository.update>>
): UpdateUserData {
    return {
        id: input.id,
        firstName: input.firstName,
        lastName: input.lastName,
        role: input.role,
        memberSince: input.memberSince,
        lastLogin: input.lastLogin,
        createdAt: input.createdAt,
        ...mapUserPlotsAssignment(input.plotMemberships),
    };
}
