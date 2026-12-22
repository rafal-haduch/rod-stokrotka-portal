'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { UserDetails } from '@/features/user/domain/user-read-models';
import { deleteUser } from '@/features/user/server/actions/delete-user-action';
import { DeletedUserResponse } from '@/features/user/contracts/user-api-contracts';
import { DeleteUserForm } from '@/features/user/ui/delete-user/delete-user-form';
import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';

interface DeleteUserModalProps {
    user: UserDetails;
    onClose: () => void;
    onUserDeleted: (deletedUser: DeletedUserResponse) => void;
}

export function DeleteUserModal({ user, onClose, onUserDeleted }: DeleteUserModalProps) {
    const [result, setResult] = useState<SafeActionResult<DeletedUserResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        const res = await safeAction(() => deleteUser(formData));

        setResult(res);

        if (res.success) {
            onUserDeleted(res.data);
        }

        setLoading(false);
    }

    const errorMsg = !result?.success && result?.errorMsg ? result.errorMsg : null;

    return (
        <Modal
            isOpen
            onClose={onClose}
            size="small"
            panelHTMLAttributes={{
                'aria-labelledby': 'delete-user-modal-title',
                'aria-describedby': 'delete-user-modal-description',
            }}
        >
            <>
                <h2 id="delete-user-modal-title" className="mb-4 px-6 text-xl">
                    Usuń konto działkowca
                </h2>
                <p id="delete-user-modal-description" className="mb-4 text-center">
                    Czy na pewno chcesz usunąć konto działkowca{' '}
                    <strong className="whitespace-nowrap">{`${user.firstName} ${user.lastName} (${getUserRoleLabel(user.role)})`}</strong>
                    ? <br />{' '}
                    <strong className="text-state-warning">
                        Uwaga - tę operację może cofnąć jedynie administrator strony!
                    </strong>
                </p>
                <DeleteUserForm
                    userId={user.id}
                    onSubmit={handleSubmit}
                    onCloseModal={onClose}
                    loading={loading}
                    errorMsg={errorMsg}
                />
            </>
        </Modal>
    );
}
