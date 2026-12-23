'use client';

import { useState } from 'react';
import { UserRole } from '@prisma/client';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

import { updateUser } from '@/features/user/server/actions/update-user-action';
import { UserDetails } from '@/features/user/domain/user-read-models';
import { UpdatedUserResponse } from '@/features/user/server/user-api-responses';
import { UpdateUserForm } from '@/features/user/ui/update-user/update-user-form';

interface UpdateUserModalProps {
    user: UserDetails;
    assignableRoles: UserRole[];
    plotOptions: PlotMinimalReference[];
    onClose: () => void;
    onUserUpdated: (updatedUserRow: UpdatedUserResponse) => void;
}

export function UpdateUserModal({
    user,
    assignableRoles,
    plotOptions,
    onClose,
    onUserUpdated,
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
            onUserUpdated(res.data);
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
            ariaLabelledBy="update-user-form-heading"
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            <UpdateUserForm
                userData={user}
                assignableRoles={assignableRoles}
                plotOptions={plotOptions}
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
            />
        </Modal>
    );
}
