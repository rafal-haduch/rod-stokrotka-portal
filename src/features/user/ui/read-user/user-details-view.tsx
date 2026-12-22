import { Pencil } from 'lucide-react';

import { formatDate } from '@/utils/format-date';
import { CRUDModalType } from '@/types/crud-modal';

import { UserDetails } from '@/features/user/domain/user-read-models';
import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';
import { AssignedPlotsListToUser } from '@/features/user/ui/assigned-plots-list-to-user';

interface UserDetailsViewProps {
    user: UserDetails;
    onRequestEdit: (type: CRUDModalType, user: UserDetails) => void;
}

export function UserDetailsView({ user, onRequestEdit }: UserDetailsViewProps) {
    return (
        <section className="mx-auto max-w-lg py-3">
            <h2 id="read-user-details-heading" className="mb-3 text-center text-lg font-semibold">
                Dane konta działkowca
            </h2>

            <dl className="divide-surface-border/40 border-surface-border divide-y rounded-2xl border-2 px-4 text-sm sm:px-5">
                <Field term="Imię:">{user.firstName}</Field>
                <Field term="Nazwisko:">{user.lastName}</Field>
                <Field term="Rola:">{getUserRoleLabel(user.role)}</Field>
                <Field term="Działki dzierżawione:">
                    <AssignedPlotsListToUser plots={user.leasePlots} />
                </Field>
                <Field term="Działki współużytkowane:">
                    <AssignedPlotsListToUser plots={user.jointlyUsedPlots} />
                </Field>
                <Field term="Ostatnie logowanie:">{formatDate(user.lastVisit)}</Field>
                <Field term="Członek ROD od:">{formatDate(user.memberSince)}</Field>
                <Field term="Konto utworzono:">{formatDate(user.createdAt)}</Field>
            </dl>

            <button
                onClick={() => onRequestEdit('update', user)}
                title="Edytuj dane wybranego konta"
                className="btn btn-md btn-primary mx-auto mt-4 md:hidden"
            >
                Edytuj dane <Pencil aria-hidden="true" />
            </button>
        </section>
    );
}

function Field({ term, children }: { term: string; children: React.ReactNode }) {
    return (
        <div className="grid gap-1 py-2 sm:grid-cols-[minmax(9rem,0.8fr)_1.2fr] sm:items-center sm:gap-3">
            <dt className="text-foreground-muted">{term}</dt>
            <dd className="text-theme-txt-secondary text-base">{children}</dd>
        </div>
    );
}
