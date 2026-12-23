'use client';

import { useState } from 'react';
import type { UserRole } from '@prisma/client';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-types';

import { createUser } from '@/features/user/server/actions/create-user-action';
import { CreatedUserResponse } from '@/features/user/server/user-api-responses';
import { CreateUserForm } from '@/features/user/ui/create-user/create-user-form';
import { CreateUserSuccess } from '@/features/user/ui/create-user/create-user-success';

interface CreateUserModalProps extends ComponentWithPlotOptionsProps {
    onClose: () => void;
    onUserCreated: (createdUser: CreatedUserResponse) => void;
    assignableRoles: UserRole[];
}

export function CreateUserModal({
    onClose,
    onUserCreated,
    plotOptions,
    assignableRoles,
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
            isOpen
            onClose={() => {
                setResult(null);
                onClose();
            }}
            size="medium"
            ariaLabelledBy="create-user-form-heading"
            lockScroll
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            {result?.success && result.data ? (
                <CreateUserSuccess result={result.data} />
            ) : (
                <CreateUserForm
                    onSubmit={handleSubmit}
                    plotOptions={plotOptions}
                    assignableRoles={assignableRoles}
                    loading={loading}
                    errorMsg={errorMsg}
                />
            )}
        </Modal>
    );
}
