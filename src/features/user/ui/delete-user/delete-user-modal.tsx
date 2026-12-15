'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

import { ActionResult } from '@/contracts/action-result';
import { safeAction, SafeActionResult } from '@/lib/safe-action';

import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { deleteUser } from '@/features/user/server/actions/delete-user-action';
import { DeletedUserResponse } from '@/features/user/contracts/user-api-contracts';

import { DeleteUserForm } from '@/features/user/ui/delete-user/delete-user-form';
import Modal from '@/components/ui/modal';
import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';

interface Props {
    user: UserAccountDetails;
    isOpen: boolean;
    onCloseModal: () => void;
    onUserDeleted: (deletedUser: DeletedUserResponse) => void;
}

export default function DeleteUserModal({ user, isOpen, onCloseModal, onUserDeleted }: Props) {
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
        <Modal isOpen={isOpen} onClose={onCloseModal}>
            {errorMsg ? (
                <p className="text-state-error text-center">{errorMsg}</p>
            ) : (
                <>
                    <p
                        id="delete-user-form-heading"
                        className="mb-4 text-center text-xl font-semibold"
                    >
                        Usuń konto działkowca
                    </p>
                    <p className="text-theme-foreground-content mb-4 text-center">
                        Czy na pewno chcesz usunąć konto działkowca{' '}
                        <strong className="whitespace-nowrap">{`${user.firstName} ${user.lastName} (${getUserRoleLabel(user.role)})`}</strong>
                        ? <br /> Uwaga - tę operację może cofnąć jedynie administrator strony!
                    </p>
                    <DeleteUserForm
                        userData={user}
                        onSubmit={handleSubmit}
                        onCloseModal={onCloseModal}
                        loading={loading}
                    />
                </>
            )}
        </Modal>
    );
}
