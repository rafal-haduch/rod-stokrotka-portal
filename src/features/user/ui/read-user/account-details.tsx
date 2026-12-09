import { formatDate } from '@/utils/format-date';

import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';
import AssignedPlotsListToUser from '@/features/user/ui/display-plot-list-assigned-to-user-in-ui';

interface AccountDetailsProps {
    accountData: UserAccountDetails;
}

export function AccountDetails({ accountData }: AccountDetailsProps) {
    return (
        <section className="mx-auto max-w-lg py-3">
            <h2 id="read-user-details-heading" className="mb-3 text-center text-lg font-semibold">
                Dane konta działkowca
            </h2>

            <dl className="divide-surface-border/40 border-surface-border divide-y rounded-2xl border-2 px-4 text-sm sm:px-5">
                <Field term="Imię:">{accountData.firstName}</Field>
                <Field term="Nazwisko:">{accountData.lastName}</Field>
                <Field term="Rola:">{getUserRoleLabel(accountData.role)}</Field>
                <Field term="Członek ROD od:">{formatDate(accountData.memberSince)}</Field>
                <Field term="Działki dzierżawione:">
                    <AssignedPlotsListToUser plots={accountData.leasePlots} />
                </Field>
                <Field term="Działki współużytkowane:">
                    <AssignedPlotsListToUser plots={accountData.jointlyUsedPlots} />
                </Field>
                <Field term="Konto utworzono:">{formatDate(accountData.createdAt)}</Field>
                <Field term="Ostatnie logowanie:">{formatDate(accountData.lastLogin)}</Field>
            </dl>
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
