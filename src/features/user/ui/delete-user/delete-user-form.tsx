'use client';

import { CustomButton } from '@/components/ui/custom-button';

import { UserAccountDetails } from '@/features/user/domain/user-read-models';

interface Props {
    userData: UserAccountDetails;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onCloseModal: () => void;
    loading: boolean;
}

export function DeleteUserForm({ userData, onSubmit, onCloseModal, loading }: Props) {
    return (
        <form onSubmit={onSubmit} aria-labelledby="delete-user-form-heading">
            <input type="hidden" name="userId" value={userData.id}></input>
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
