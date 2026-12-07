'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/shared/actions/safe-action';
import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-options-props';

import { createUser } from '@/features/user/domain/actions/create-user-action';
import { CreateUserData } from '@/features/user/domain/user-api-contracts';

import { CreateUserForm } from '@/features/user/ui/crud-forms/create-user-form';
import { CreateUserSuccess } from '@/features/user/ui/crud-views/create-user-success';
import { CRUDModal } from '@/components/ui/crud-modal';
import Portal from '@/components/ui/portal';

interface Props extends ComponentWithPlotOptionsProps {
    onCloseModal: () => void;
    onUserCreated: (newUserData: CreateUserData) => void;
}

export function CreateUserModal({ plotOptions, onCloseModal, onUserCreated }: Props) {
    const [result, setResult] = useState<SafeActionResult<CreateUserData> | null>(null);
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
        <Portal>
            <CRUDModal
                ariaLabel="Okno tworzenia nowego konta dla działkowca"
                titleCloseButton="Zamknij okno"
                resetResult={() => setResult(null)}
                onCloseModal={onCloseModal}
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
            </CRUDModal>
        </Portal>
    );
}
