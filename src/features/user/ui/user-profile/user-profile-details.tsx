import Link from 'next/link';
import { UserRole } from '@prisma/client';
import { KeyRound } from 'lucide-react';

import { ROUTES } from '@/config/routes';

import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';
import { formatDateToString } from '@/utils/format-date';

interface UserProfileDetailsProps {
    firstName: string;
    lastName: string;
    role: UserRole;
    plots: string[];
    createdAt: Date;
    memberSince: Date | null;
}

export default function UserProfileDetails({
    firstName,
    lastName,
    role,
    plots,
    createdAt,
    memberSince,
}: UserProfileDetailsProps) {

    return (
        <div className="mx-auto max-w-lg py-6">
            <dl className="divide-surface-border/40 border-surface-border divide-y rounded-2xl border-2 px-5 sm:px-6">
                {/* --- First Name --- */}
                <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                    <dt className="text-foreground-muted text-sm font-medium">Imię:</dt>
                    <dd className="text-theme-txt-secondary">{firstName}</dd>
                </div>
                {/* --- Last Name --- */}
                <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                    <dt className="text-foreground-muted text-sm font-medium">Nazwisko:</dt>
                    <dd className="text-theme-txt-secondary">{lastName}</dd>
                </div>
                {/* --- Role --- */}
                <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                    <dt className="text-foreground-muted text-sm font-medium">Rola:</dt>
                    <dd className="text-theme-txt-secondary">{getUserRoleLabel(role)}</dd>
                </div>
                {/* --- Plots --- */}
                <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                    <dt className="text-foreground-muted text-sm font-medium">Działki:</dt>
                    <dd className="text-theme-txt-secondary">{plots.join(', ')}</dd>
                </div>
                {/* --- Created at --- */}
                <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                    <dt className="text-foreground-muted text-sm font-medium">Konto utworzono:</dt>
                    <dd className="text-theme-txt-secondary">{formatDateToString(createdAt)}</dd>
                </div>
                {/* --- Association member as of --- */}
                <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                    <dt className="text-foreground-muted text-sm font-medium">Członek ROD od:</dt>
                    <dd className="text-theme-txt-secondary">{formatDateToString(memberSince)}</dd>
                </div>
                {/* --- Password --- */}
                <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                    <dt className="text-foreground-muted text-sm font-medium">Hasło:</dt>
                    <dd>
                        <Link
                            href={ROUTES.CHANGE_PASSWORD.path}
                            className="inline-flex items-center gap-2 underline"
                        >
                            Zmień hasło <KeyRound aria-hidden="true" size={18} />
                        </Link>
                    </dd>
                </div>
            </dl>
        </div>
    );
}
