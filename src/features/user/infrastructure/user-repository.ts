import 'server-only';

import { PlotRole, UserRole } from '@prisma/client';

import { prisma } from '@/lib/prisma/prisma';

import {
    UserProfileFromDb,
    userProfileSelect,
    UserAccountDetailsListFromDb,
    userAccountDetailsSelect,
    userWithPlotAssignmentsInclude,
    userForAuthSelect,
    UserForAuth,
} from '@/features/user/infrastructure/user-queries';

interface CreateUserDbInput {
    firstName: string;
    lastName: string;
    role: UserRole;
    memberSince: Date | null;
    login: string;
    passwordHash: string;
    leasePlotIds: number[];
    jointlyUsedPlotIds: number[];
}

interface UpdateUserDbInput {
    id: number;
    firstName: string;
    lastName: string;
    role: UserRole;
    memberSince: Date | null;
    leasePlotIds: number[];
    jointlyUsedPlotIds: number[];
}

export const userRepository = {
    /** Creates a user and assigns plots in one transaction. */
    async create({
        firstName,
        lastName,
        role,
        memberSince,
        login,
        passwordHash,
        leasePlotIds,
        jointlyUsedPlotIds,
    }: CreateUserDbInput) {
        return prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    firstName,
                    lastName,
                    memberSince,
                    login,
                    passwordHash,
                    role,
                },
            });

            if (leasePlotIds.length > 0) {
                await tx.userPlot.createMany({
                    data: leasePlotIds.map((id) => ({
                        userId: user.id,
                        plotId: id,
                        role: PlotRole.LESSEE,
                    })),
                });
            }

            if (jointlyUsedPlotIds.length > 0) {
                await tx.userPlot.createMany({
                    data: jointlyUsedPlotIds.map((id) => ({
                        userId: user.id,
                        plotId: id,
                        role: PlotRole.CO_USER,
                    })),
                });
            }

            return tx.user.findUniqueOrThrow({
                where: { id: user.id },
                ...userWithPlotAssignmentsInclude,
            });
        });
    },

    /** Replaces a user's data and plot assignments in one transaction. */
    async update({
        id,
        firstName,
        lastName,
        role,
        memberSince,
        leasePlotIds,
        jointlyUsedPlotIds,
    }: UpdateUserDbInput) {
        return prisma.$transaction(async (tx) => {
            await tx.user.update({
                where: { id },
                data: { firstName, lastName, role, memberSince },
            });

            await tx.userPlot.deleteMany({
                where: { userId: id },
            });

            if (leasePlotIds.length > 0) {
                await tx.userPlot.createMany({
                    data: leasePlotIds.map((plotId) => ({
                        userId: id,
                        plotId: plotId,
                        role: PlotRole.LESSEE,
                    })),
                });
            }

            if (jointlyUsedPlotIds.length > 0) {
                await tx.userPlot.createMany({
                    data: jointlyUsedPlotIds.map((plotId) => ({
                        userId: id,
                        plotId: plotId,
                        role: PlotRole.CO_USER,
                    })),
                });
            }

            return tx.user.findUniqueOrThrow({
                where: { id },
                ...userWithPlotAssignmentsInclude,
            });
        });
    },

    //TODO: Add soft delete by set 'deleted_at'

    /** Permanently deletes a user and their plot assignments in one transaction. */
    async hardDelete(id: number): Promise<void> {
        await prisma.$transaction(async (tx) => {
            await tx.userPlot.deleteMany({
                where: { userId: id },
            });

            await tx.user.delete({
                where: { id },
            });
        });
    },

    async findUserProfileById(id: number): Promise<UserProfileFromDb | null> {
        return prisma.user.findUnique({
            where: { id },
            select: userProfileSelect.select,
        });
    },

    async findUserForAuthByLogin(login: string): Promise<UserForAuth | null> {
        return prisma.user.findUnique({
            where: { login },
            select: userForAuthSelect.select,
        });
    },

    async findAllUserAccountDetails(): Promise<UserAccountDetailsListFromDb> {
        return prisma.user.findMany(userAccountDetailsSelect);
    },

    async findPasswordHashByUserId(id: number) {
        return prisma.user.findUnique({
            where: { id },
            select: { passwordHash: true },
        });
    },

    async updatePasswordHashByUserId(id: number, newPasswordHash: string): Promise<void> {
        await prisma.user.update({
            where: { id },
            data: { passwordHash: newPasswordHash },
        });
    },

    async updateLastLogin(id: number): Promise<void> {
        await prisma.user.update({
            where: { id },
            data: { lastLogin: new Date() },
        });
    },

    async markVisitOnDate(id: number, date: Date) {
        return prisma.user.update({
            where: { id },
            data: { lastVisit: date },
        });
    },
};
