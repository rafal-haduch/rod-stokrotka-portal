import { PlotRole } from '@prisma/client';

import { AssignmentPlotToUser } from '@/features/plot/domain/plot-db-types';

import {
    CreatedUserResponse,
    GetUserAccountDetailsListResponse,
    GetUserProfileResponse,
    UpdatedUserResponse,
} from '@/features/user/contracts/user-api-contracts';

import {
    UserProfileFromDb,
    UserAccountDetailsListFromDb,
} from '@/features/user/infrastructure/user-queries';
import { userRepository } from '@/features/user/infrastructure/user-repository';

import { PlotsAssignedToUser } from '@/features/user/domain/user-types';

/** Maps database plot memberships to the user's plot assignments. */
function mapPlotAssignments(plotMembershipsFromDb: AssignmentPlotToUser[]): PlotsAssignedToUser {
    return {
        leasePlots: plotMembershipsFromDb
            .filter((m) => m.role === PlotRole.LESSEE)
            .map((m) => ({ id: m.plot.id, number: m.plot.number })),
        jointlyUsedPlots: plotMembershipsFromDb
            .filter((m) => m.role === PlotRole.CO_USER)
            .map((m) => ({ id: m.plot.id, number: m.plot.number })),
    };
}

/** Maps the profile query result to the client response. */
export function mapToUserProfile(input: UserProfileFromDb): GetUserProfileResponse {
    return {
        firstName: input.firstName,
        lastName: input.lastName,
        role: input.role,
        createdAt: input.createdAt,
        memberSince: input.memberSince,
        ...mapPlotAssignments(input.plotMemberships),
    };
}

/** Maps account detail query results to the client response. */
export function mapToUserAccountDetailsList(
    input: UserAccountDetailsListFromDb
): GetUserAccountDetailsListResponse {
    return input.map((userRow) => ({
        id: userRow.id,
        firstName: userRow.firstName,
        lastName: userRow.lastName,
        role: userRow.role,
        lastLogin: userRow.lastLogin,
        memberSince: userRow.memberSince,
        createdAt: userRow.createdAt,
        plots: userRow.plotMemberships.length,
        ...mapPlotAssignments(userRow.plotMemberships),
    }));
}

/** Maps the created user record from the database  to the client response. */
export function mapToCreatedUser(
    input: Awaited<ReturnType<typeof userRepository.create>>,
    password: string
): CreatedUserResponse {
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
        ...mapPlotAssignments(input.plotMemberships),
    };
}

/** Maps the updated user record from the database to the client response. */
export function mapToUpdatedUser(
    input: Awaited<ReturnType<typeof userRepository.update>>
): UpdatedUserResponse {
    return {
        id: input.id,
        firstName: input.firstName,
        lastName: input.lastName,
        role: input.role,
        memberSince: input.memberSince,
        lastLogin: input.lastLogin,
        createdAt: input.createdAt,
        ...mapPlotAssignments(input.plotMemberships),
    };
}
