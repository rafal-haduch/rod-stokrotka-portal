import { PlotRole, UserRole } from '@prisma/client';

import { prisma } from '@/lib/prisma/prisma';

import {
    UserProfileFromDb,
    userProfileSelect,
    UserTableRowsFromDb,
    userTableRowsSelect,
    userWithPlotsInclude,
} from '@/features/user/infrastructure/user-db-types';

// === TYPES FOR DB OPERATIONS ===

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

// === USER REPOSITORY ===

export const userRepository = {
    // === TRANSACTIONAL OPERATIONS (CREATE, UPDATE, DELETE) ===

    /**
     * Creates a new user along with assigned plots if provided.
     *
     * This operation is executed inside a transaction.
     * @returns The newly created user including assigned plots.
     */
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
                    passwordHash: passwordHash,
                    role: role,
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
                ...userWithPlotsInclude,
            });
        });
    },

    /**
     * Updates user data and plot assignments.
     *
     * This operation is executed inside a transaction.
     * @returns The updated user including assigned plots.
     */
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
                ...userWithPlotsInclude,
            });
        });
    },

    /**
     * Deletes a user by ID and all associated plot assignments.
     *
     * This operation is executed inside a transaction.
     * @param id - User ID to delete.
     */
    async delete(id: number) {
        await prisma.$transaction(async (tx) => {
            await tx.userPlot.deleteMany({
                where: { userId: id },
            });

            await tx.user.delete({
                where: { id },
            });
        });
    },

    // === GENERAL FINDERS (INCLUDE RELATIONS) ===

    /**
     * Retrieves a user by ID.
     * @param id - User ID.
     */
    async findById(id: number) {
        return prisma.user.findUnique({
            where: { id },
        });
    },

    /**
     * Retrieves a user by ID including assigned plots.
     * @param id - User ID.
     */
    async findByIdWithPlots(id: number) {
        return prisma.user.findUnique({
            where: { id: id },
            ...userWithPlotsInclude,
        });
    },

    /**
     * Retrieves all users without relations.
     */
    async findMany() {
        return prisma.user.findMany();
    },

    /**
     * Retrieves all users including assigned plots.
     */
    async findManyWithPlots() {
        return prisma.user.findMany({
            ...userWithPlotsInclude,
        });
    },

    // === USE CASE SPECIFIC QUERIES (SELECT SUBSETS) ===

    /**
     * Retrieves a user profile by ID.
     * @param id - User ID.
     * @returns Selected user profile or null if not found.
     */
    async getUserProfile(id: number): Promise<UserProfileFromDb | null> {
        return prisma.user.findUnique({
            where: { id },
            select: userProfileSelect.select,
        });
    },

    /**
     * Retrieves all users for table display.
     * @returns Array of user table rows.
     */
    async getUserTableRows(): Promise<UserTableRowsFromDb> {
        return await prisma.user.findMany(userTableRowsSelect);
    },

    /**
     * Retrieves a user's password hash.
     * @param id - User ID.
     * @returns Object containing password hash or null if not found.
     */
    async getPasswordHash(id: number) {
        return await prisma.user.findUnique({
            where: { id },
            select: { passwordHash: true },
        });
    },

    /**
     * Updates a user's password hash.
     * @param id - User ID.
     */
    async updatePasswordHash(id: number, newPasswordHash: string) {
        await prisma.user.update({
            where: { id },
            data: { passwordHash: newPasswordHash },
        });
    },
};
