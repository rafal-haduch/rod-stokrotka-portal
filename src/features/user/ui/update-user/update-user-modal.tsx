'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';

import { PlotMinimalReference } from '@/features/plot/domain/plot-read-models';

import { updateUser } from '@/features/user/server/actions/update-user-action';
import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { UpdatedUserResponse } from '@/features/user/contracts/user-api-contracts';

import { EditUserForm } from '@/features/user/ui/update-user/edit-user-form';
import { CRUDModal } from '@/components/ui/crud-modal';
import Portal from '@/components/ui/portal';
import Modal from '@/components/ui/modal';

interface Props {
    user: UserAccountDetails;
    plotOptions: PlotMinimalReference[];
    isOpen: boolean;
    onCloseModal: () => void;
    onUpdatedUser: (updatedUserRow: UpdatedUserResponse) => void;
}

export function UpdateUserModal({ user, plotOptions, isOpen, onCloseModal, onUpdatedUser }: Props) {
    const [result, setResult] = useState<SafeActionResult<UpdatedUserResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        const res = await safeAction(() => updateUser(formData));

        setResult(res);

        if (res.success) {
            onUpdatedUser(res.data);
        }

        setLoading(false);
    }

    const errorMsg = !result?.success && result?.errorMsg ? result.errorMsg : null;

    return (
        <Modal open={isOpen} onClose={onCloseModal}>
            <EditUserForm
                userData={user}
                plotsOptions={plotOptions}
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
            />
        </Modal>
    );
}
