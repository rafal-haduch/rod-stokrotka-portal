import Link from 'next/link';

import { ROUTES } from '@/config/routes';

export default function ChangePasswordSuccess() {
    return (
        <div className="border-surface-border p-6">
            <p className="mb-8 text-center text-green-500">Hasło zostało zmienione pomyślnie.</p>
            <Link href={ROUTES.MY_ACCOUNT.path} className="btn btn-lg btn-primary mx-auto">
                Ok
            </Link>
        </div>
    );
}
