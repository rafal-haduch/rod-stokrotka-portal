'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { PlotMinimalReference } from '@/features/plot/domain/plot-read-models';

import { updateUser } from '@/features/user/server/actions/update-user-action';
import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { UpdatedUserResponse } from '@/features/user/contracts/user-api-contracts';
import { UpdateUserForm } from '@/features/user/ui/update-user/update-user-form';

interface UpdateUserModalProps {
    user: UserAccountDetails;
    plotOptions: PlotMinimalReference[];
    isOpen: boolean;
    onCloseModal: () => void;
    onUserUpdated: (updatedUserRow: UpdatedUserResponse) => void;
}

export function UpdateUserModal({
    user,
    plotOptions,
    isOpen,
    onCloseModal,
    onUserUpdated: onUpdatedUser,
}: UpdateUserModalProps) {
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
        <Modal
            isOpen={isOpen}
            onClose={() => {
                setResult(null);
                onCloseModal();
            }}
            size="medium"
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            <UpdateUserForm
                userData={user}
                plotOptions={plotOptions}
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
            />
            <UpdateUserForm
                userData={user}
                plotOptions={plotOptions}
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
            />
        </Modal>
    );
}
