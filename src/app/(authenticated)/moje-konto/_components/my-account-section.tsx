import Link from 'next/link';
import { UserRole } from '@prisma/client';
import { KeyRound } from 'lucide-react';

import { ROUTES } from '@/config/routes';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';

import { getUserRoleLabel } from '@/features/user/domain/user-helpers';

interface MyAccountProps {
    name: string;
    role: UserRole;
    //TODO: change props to required
    plots?: string[];
    createdAt?: string;
    associationMemberSince?: string;
}

export default function MyAccountSection({
    name,
    role,
    plots = ['23', '46'],
    createdAt = '23.01.2000',
    associationMemberSince = '23.01.2000',
}: MyAccountProps) {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="my-account-heading">
            <h1 id="my-account-heading" className="h2">
                Moje konto
            </h1>
            <div className="mx-auto max-w-lg py-6">
                {/* --- Name --- */}
                <dl className="divide-surface-border/40 border-surface-border divide-y rounded-2xl border-2 px-5 sm:px-6">
                    <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                        <dt className="text-foreground-muted text-sm font-medium">Imię:</dt>
                        <dd className="text-theme-txt-secondary">{name}</dd>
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
                    {/* --- Created at --- */}
                    <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                        <dt className="text-foreground-muted text-sm font-medium">
                            Konto utworzono:
                        </dt>
                        <dd className="text-theme-txt-secondary">{createdAt}</dd>
                    </div>
                    {/* --- Association member as of --- */}
                    <div className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-4">
                        <dt className="text-foreground-muted text-sm font-medium">
                            Członek ROD od:
                        </dt>
                        <dd className="text-theme-txt-secondary">{associationMemberSince}</dd>
                    </div>
                </dl>
            </div>
        </PageSection>
    );
}
