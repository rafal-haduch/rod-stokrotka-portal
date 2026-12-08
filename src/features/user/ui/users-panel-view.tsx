'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

import { CRUDModalType } from '@/types/crud-modal';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-options-props';
import {
    CreateUserData,
    DeleteUserData,
    UpdateUserData,
} from '@/features/user/contracts/user-api-contracts';
import { UserTableRow } from '@/features/user/domain/user-read-models';
import { CreateUserModal } from '@/features/user/ui/create-user/create-user-modal';
import { UpdateUserModal } from '@/features/user/ui/update-user/update-user-modal';
import DeleteUserModal from '@/features/user/ui/delete-user/delete-user-modal';
import UsersTable from '@/features/user/ui/users-table';
import { ReadUserModal } from '@/features/user/ui/details-user/read-user-modal';

interface UsersPanelViewProps extends ComponentWithPlotOptionsProps {
    userTableRows: UserTableRow[];
}

export default function UsersPanelView({ userTableRows, plotOptions }: UsersPanelViewProps) {
    //NOTE: Copy user table rows into state for local update after server action mutation.
    const [userRows, setUserRows] = useState<UserTableRow[]>(userTableRows);
    const [activeModal, setActiveModal] = useState<CRUDModalType>(null);
    const [selectedUser, setSelectedUser] = useState<UserTableRow | null>(null);

    const openModal = (type: CRUDModalType, user?: UserTableRow) => {
        setSelectedUser(user ?? null);
        setActiveModal(type);
    };

    const closeModal = () => {
        setActiveModal(null);
        setSelectedUser(null);
    };

    const addUserInTable = (createdUser: CreateUserData) => {
        const newUser: UserTableRow = {
            id: createdUser.id,
            firstName: createdUser.firstName,
            lastName: createdUser.lastName,
            role: createdUser.role,
            memberSince: createdUser.memberSince,
            plots: createdUser.leasePlots.length + createdUser.jointlyUsedPlots.length,
            leasePlots: createdUser.leasePlots,
            jointlyUsedPlots: createdUser.jointlyUsedPlots,
            createdAt: createdUser.createdAt,
            lastLogin: createdUser.lastLogin,
        };

        setUserRows((prev) => [newUser, ...prev]);
    };

    const updateUserInTable = (updatedUser: UpdateUserData) => {
        const editedUser: UserTableRow = {
            id: updatedUser.id,
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName,
            role: updatedUser.role,
            memberSince: updatedUser.memberSince,
            plots: updatedUser.leasePlots.length + updatedUser.jointlyUsedPlots.length,
            leasePlots: updatedUser.leasePlots,
            jointlyUsedPlots: updatedUser.jointlyUsedPlots,
            createdAt: updatedUser.createdAt,
            lastLogin: updatedUser.lastLogin,
        };

        setUserRows((prev) => prev.map((u) => (u.id === editedUser.id ? editedUser : u)));
    };

    const removeUserFromTable = (deletedUserId: number) => {
        setUserRows((prev) => prev.filter((u) => u.id !== deletedUserId));
    };

    return (
        <div>
            <button
                type="button"
                title="Dodaj nowe konto działkowca"
                onClick={() => openModal('create')}
                className="btn btn-lg btn-action-primary mx-auto mb-4"
            >
                <Plus />
            </button>

            <UsersTable
                data={userRows}
                onDetails={openModal}
                onUpdate={openModal}
                onDelete={openModal}
            />

            {activeModal === 'create' && (
                <CreateUserModal
                    isOpen={activeModal === 'create'}
                    plotOptions={plotOptions}
                    onCloseModal={() => {
                        closeModal();
                    }}
                    onUserCreated={(createdUser: CreateUserData) => {
                        addUserInTable(createdUser);
                    }}
                />
            )}

            {activeModal === 'read' && selectedUser && (
                <ReadUserModal user={selectedUser} onCloseModal={() => closeModal()} />
            )}

            {activeModal === 'update' && selectedUser && (
                <UpdateUserModal
                    user={selectedUser}
                    plotOptions={plotOptions}
                    isOpen={activeModal === 'update' && !!selectedUser}
                    onCloseModal={() => closeModal()}
                    onUpdatedUser={(updatedUser: UpdateUserData) => {
                        closeModal();
                        updateUserInTable(updatedUser);
                    }}
                />
            )}

            {activeModal === 'delete' && selectedUser && (
                <DeleteUserModal
                    user={selectedUser}
                    onCloseModal={closeModal}
                    onUserDeleted={(deletedUser: DeleteUserData) => {
                        closeModal();
                        removeUserFromTable(deletedUser.id);
                    }}
                />
            )}
        </div>
    );
}
