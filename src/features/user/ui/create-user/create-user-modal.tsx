'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-options-props';

import { createUser } from '@/features/user/server/actions/create-user-action';
import { CreatedUserResponse } from '@/features/user/contracts/user-api-contracts';
import { CreateUserForm } from '@/features/user/ui/create-user/create-user-form';
import { CreateUserSuccess } from '@/features/user/ui/create-user/create-user-success';

interface CreateUserModalProps extends ComponentWithPlotOptionsProps {
    isOpen: boolean;
    onCloseModal: () => void;
    onUserCreated: (newUserData: CreatedUserResponse) => void;
}

export function CreateUserModal({
    isOpen,
    onCloseModal,
    onUserCreated,
    plotOptions,
}: CreateUserModalProps) {
    const [result, setResult] = useState<SafeActionResult<CreatedUserResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const res = await safeAction(() => createUser(formData));
        setResult(res);

        if (res.success) {
            onUserCreated(res.data);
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
            lockScroll
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            {result?.success && result.data ? (
                <CreateUserSuccess result={result.data} />
            ) : (
                <CreateUserForm
                    onSubmit={handleSubmit}
                    plotOptions={plotOptions}
                    loading={loading}
                    errorMsg={errorMsg}
                />
            )}
        </Modal>
    );
}
