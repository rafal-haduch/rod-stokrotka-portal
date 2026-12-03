'use client';

import { useState } from 'react';
import { Save } from 'lucide-react';

import { changePassword } from '@/features/auth/domain/actions/change-password.action';

import ChangePasswordSuccess from './change-password-success';
import { ActionResult } from '@/shared/contracts/action-result';

//TODO: improve responsive styles
export default function ChangePasswordForm() {
    const [result, setResult] = useState<ActionResult<void> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log('handleSubmit');

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const res = await changePassword(formData);

        setResult(res);
        setLoading(false);
    }

    const errorMsg = result && !result.success ? result.errorMsg : null;

    return result?.success ? (
        <ChangePasswordSuccess />
    ) : (
        <div className="overflow-x-auto">
            <form
                onSubmit={handleSubmit}
                className="from-surface-gradient-from to-surface-gradient-to border-surface-border mx-auto w-fit rounded-xl border-3 bg-linear-to-br shadow-lg"
            >
                <fieldset className="grid max-w-xl min-w-sm grid-cols-3 space-x-2 gap-y-3 p-8 whitespace-nowrap">
                    {/* Current Password  */}
                    <label className="text-surface-content col-span-1 flex items-center justify-end">
                        Aktualne hasło:
                    </label>
                    <input
                        type="password"
                        name="currentPassword"
                        required
                        className="input-form col-span-2"
                    />
                    {/* New Password  */}
                    <label className="text-surface-content white col-span-1 flex items-center justify-end">
                        Nowe hasło:
                    </label>
                    <input
                        type="password"
                        name="newPassword"
                        required
                        className="input-form col-span-2"
                    />
                    {/* Repeat New Password */}
                    <label className="text-surface-content col-span-1 flex items-center justify-end whitespace-normal sm:whitespace-nowrap">
                        Powtórz nowe hasło:
                    </label>
                    <input
                        type="password"
                        name="newPasswordRepeat"
                        required
                        className="input-form col-span-2"
                    />
                    {/* Error  */}
                    <div className="col-span-3 min-h-10 text-center sm:min-h-4">
                        {errorMsg && <p className="text-red-500">{errorMsg}</p>}
                    </div>
                    {/* Button */}
                    <div className="col-span-3">
                        <button
                            title="Zmień hasło"
                            disabled={loading}
                            className="btn btn-lg btn-outline mx-auto"
                        >
                            Zapisz <Save />
                        </button>
                    </div>
                </fieldset>
            </form>
        </div>
    );
}
