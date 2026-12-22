'use client';

import { UserDetails } from '@/features/user/domain/user-read-models';

interface DeleteUserFormProps {
    userId: UserDetails['id'];
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onCloseModal: () => void;
    loading: boolean;
    errorMsg: string | null;
}

export function DeleteUserForm({
    userId,
    onSubmit,
    onCloseModal,
    loading,
    errorMsg,
}: DeleteUserFormProps) {
    return (
        <form onSubmit={onSubmit} aria-labelledby="delete-user-form-heading">
            <input type="hidden" name="userId" value={userId}></input>
            {errorMsg && (
                <p role="alert" className="text-state-error mb-4 text-center">
                    {errorMsg}
                </p>
            )}
            <div className="flex flex-row items-center justify-evenly gap-4 sm:gap-0">
                <button type="submit" disabled={loading} className="btn btn-md btn-danger-action">
                    Usuń konto
                </button>
                <button
                    type="button"
                    onClick={onCloseModal}
                    className="btn btn-md btn-action-secondary"
                >
                    Anuluj
                </button>
            </div>
        </form>
    );
}
