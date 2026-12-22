'use client';

import { useState } from 'react';
import { PlusIcon } from 'lucide-react';

import { CRUDModalType } from '@/types/crud-modal';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-options-props';

import {
    CreatedUserResponse,
    DeletedUserResponse,
    UpdatedUserResponse,
} from '@/features/user/contracts/user-api-contracts';
import { UserDetails } from '@/features/user/domain/user-read-models';
import { UsersTable } from '@/features/user/ui/users-panel/users-table';
import { CreateUserModal } from '@/features/user/ui/create-user/create-user-modal';
import { ReadUserModal } from '@/features/user/ui/read-user/read-user-modal';
import { UpdateUserModal } from '@/features/user/ui/update-user/update-user-modal';
import { DeleteUserModal } from '@/features/user/ui/delete-user/delete-user-modal';

interface UsersPanelViewProps extends ComponentWithPlotOptionsProps {
    userTableRows: UserDetails[];
}

export default function UsersPanelView({ userTableRows, plotOptions }: UsersPanelViewProps) {
    //NOTE: Copy user table rows into state for local update after server action mutation.
    const [userRows, setUserRows] = useState<UserDetails[]>(userTableRows);
    const [activeModal, setActiveModal] = useState<CRUDModalType>(null);
    const [selectedUser, setSelectedUser] = useState<UserDetails | null>(null);

    const openModal = (type: CRUDModalType, user?: UserDetails) => {
        setSelectedUser(user ?? null);
        setActiveModal(type);
    };

    const closeModal = () => {
        setActiveModal(null);
        setSelectedUser(null);
    };

    const addUserInTable = (createdUser: CreatedUserResponse) => {
        const newUser: UserDetails = {
            id: createdUser.id,
            firstName: createdUser.firstName,
            lastName: createdUser.lastName,
            role: createdUser.role,
            memberSince: createdUser.memberSince,
            leasePlots: createdUser.leasePlots,
            jointlyUsedPlots: createdUser.jointlyUsedPlots,
            createdAt: createdUser.createdAt,
            lastVisit: createdUser.lastVisit,
        };

        setUserRows((prev) => [newUser, ...prev]);
    };

    const updateUserInTable = (updatedUser: UpdatedUserResponse) => {
        const editedUser: UserDetails = {
            id: updatedUser.id,
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName,
            role: updatedUser.role,
            memberSince: updatedUser.memberSince,
            leasePlots: updatedUser.leasePlots,
            jointlyUsedPlots: updatedUser.jointlyUsedPlots,
            createdAt: updatedUser.createdAt,
            lastVisit: updatedUser.lastVisit,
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
                <PlusIcon aria-hidden="true" />
            </button>

            <UsersTable
                usersList={userRows}
                onDetails={openModal}
                onUpdate={openModal}
                onDelete={openModal}
            />

            {activeModal === 'create' && (
                <CreateUserModal
                    plotOptions={plotOptions}
                    onClose={() => {
                        closeModal();
                    }}
                    onUserCreated={(createdUser: CreatedUserResponse) => {
                        addUserInTable(createdUser);
                    }}
                />
            )}

            {activeModal === 'read' && selectedUser && (
                <ReadUserModal
                    user={selectedUser}
                    onClose={() => closeModal()}
                    onRequestEdit={openModal}
                />
            )}

            {activeModal === 'update' && selectedUser && (
                <UpdateUserModal
                    user={selectedUser}
                    plotOptions={plotOptions}
                    onClose={() => closeModal()}
                    onUserUpdated={(updatedUser: UpdatedUserResponse) => {
                        closeModal();
                        updateUserInTable(updatedUser);
                    }}
                />
            )}

            {activeModal === 'delete' && selectedUser && (
                <DeleteUserModal
                    user={selectedUser}
                    onClose={closeModal}
                    onUserDeleted={(deletedUser: DeletedUserResponse) => {
                        closeModal();
                        removeUserFromTable(deletedUser.id);
                    }}
                />
            )}
        </div>
    );
}
