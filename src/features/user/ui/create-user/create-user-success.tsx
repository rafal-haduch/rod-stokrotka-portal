'use client';

import { useState } from 'react';
import { Copy, TriangleAlert } from 'lucide-react';

import { cn } from '@/lib/cn';

import { CreatedUserResponse } from '@/features/user/contracts/user-api-contracts';
import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';

interface CreateUserSuccessProps {
    result: CreatedUserResponse;
}

export function CreateUserSuccess({ result }: CreateUserSuccessProps) {
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState(false);

    async function copyCredentials() {
        setCopied(false);
        setCopyError(false);

        try {
            await navigator.clipboard.writeText(
                `${result.firstName} ${result.lastName} - login: ${result.login} hasło: ${result.password}`
            );
            setCopied(true);
            window.setTimeout(() => setCopied(false), 3000);
        } catch {
            setCopyError(true);
        }
    }

    return (
        <section
            aria-labelledby="success-heading"
            className="mx-auto w-full max-w-xl rounded-lg p-1 sm:p-2"
        >
            <div className="flex flex-col gap-5">
                <header className="space-y-2 text-center">
                    <h2
                        id="success-heading"
                        className="text-state-success text-lg font-semibold sm:text-xl"
                    >
                        Konto zostało utworzone
                    </h2>
                    <p>
                        Konto dla{' '}
                        <strong className="text-foreground">
                            {`${result.firstName} ${result.lastName}`}
                        </strong>{' '}
                        ({getUserRoleLabel(result.role)}) jest gotowe.
                    </p>
                </header>

                <section aria-labelledby="credentials-heading" className="w-full">
                    <h3
                        id="credentials-heading"
                        className="border-surface-border text-foreground-muted mb-3 border-b pb-2 text-center text-sm font-semibold"
                    >
                        Dane logowania
                    </h3>
                    <dl className="grid grid-cols-1 items-start gap-x-4 gap-y-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-y-3">
                        <dt className="text-sm font-medium sm:pt-2 sm:text-right">Login:</dt>
                        <dd>
                            <output
                                aria-label="Login nowego użytkownika"
                                className="input-form block w-full min-w-0 py-2 text-center break-all"
                            >
                                {result.login}
                            </output>
                        </dd>
                        <dt className="text-sm font-medium sm:pt-2 sm:text-right">Hasło:</dt>
                        <dd>
                            <output
                                aria-label="Hasło nowego użytkownika"
                                className="input-form block w-full min-w-0 py-2 text-center break-all"
                            >
                                {result.password}
                            </output>
                        </dd>
                    </dl>
                </section>

                <div className="flex flex-col items-center gap-2">
                    <button
                        type="button"
                        aria-label="Skopiuj login i hasło do schowka"
                        onClick={copyCredentials}
                        className="btn btn-lg btn-primary w-full sm:w-auto"
                    >
                        Kopiuj dane logowania
                        <Copy aria-hidden="true" />
                    </button>
                    <p
                        role="status"
                        aria-live="polite"
                        aria-atomic="true"
                        className={cn(
                            'min-h-5 text-center text-sm transition-opacity duration-200',
                            copied || copyError ? 'opacity-100' : 'opacity-0'
                        )}
                    >
                        {copied
                            ? 'Skopiowano dane.'
                            : copyError
                              ? 'Nie udało się skopiować. Zaznacz dane i skopiuj je ręcznie.'
                              : ' '}
                    </p>

                    <div className="border-state-warning flex w-full items-start gap-3 rounded-md border-2 p-2 sm:p-4">
                        <TriangleAlert
                            aria-hidden="true"
                            className="text-state-warning mt-0.5 shrink-0"
                        />
                        <p className="text-base leading-6">
                            Przekaż te dane osobie, dla której utworzono konto. Hasło będzie
                            widoczne tylko teraz!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
