import 'server-only';

import { Prisma } from '@prisma/client';

/** Required fields for user authentication during login. */
export const userForAuthSelect = Prisma.validator<Prisma.UserDefaultArgs>()({
    select: {
        id: true,
        role: true,
        passwordHash: true,
    },
});

/** Representing the result of query using `userForAuthSelect`. */
export type UserForAuth = Prisma.UserGetPayload<typeof userForAuthSelect>;

/** User and plot assignments with their membership roles. */
export const userWithPlotAssignmentsInclude = Prisma.validator<Prisma.UserDefaultArgs>()({
    include: {
        plotMemberships: {
            select: {
                role: true,
                plot: {
                    select: {
                        id: true,
                        number: true,
                    },
                },
            },
        },
    },
});

/** Representing the result of query using `userWithPlotAssignmentsInclude`. */
export type UserWithPlotAssignmentsFromDb = Prisma.UserGetPayload<
    typeof userWithPlotAssignmentsInclude
>;

/** Representing the result of query using `userWithPlotAssignmentsInclude` with `findMany`. */
export type UsersWithPlotAssignmentsFromDb = UserWithPlotAssignmentsFromDb[];

/** Fields needed for the signed-in user's profile view. */
export const userProfileSelect = Prisma.validator<Prisma.UserDefaultArgs>()({
    select: {
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
        memberSince: true,
        plotMemberships: {
            select: {
                role: true,
                plot: {
                    select: {
                        id: true,
                        number: true,
                    },
                },
            },
        },
    },
});

/** Representing the result of query using `userProfileSelect`. */
export type UserProfileFromDb = Prisma.UserGetPayload<typeof userProfileSelect>;

/** Fields needed for account details shown in the admin area. */
export const userAccountDetailsSelect = Prisma.validator<Prisma.UserDefaultArgs>()({
    select: {
        id: true,
        firstName: true,
        lastName: true,
        role: true,
        memberSince: true,
        createdAt: true,
        lastVisit: true,
        plotMemberships: {
            select: {
                role: true,
                plot: {
                    select: {
                        id: true,
                        number: true,
                    },
                },
            },
        },
    },
});

/** Representing the result of query using  `userAccountDetailsSelect`. */
export type UserAccountDetailsListFromDb = Prisma.UserGetPayload<typeof userAccountDetailsSelect>[];
