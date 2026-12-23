import type { UserRole } from '@prisma/client';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import DecorativeLine from '@/components/layout/decorative-line';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-types';
import { UserDetails } from '@/features/user/domain/user-read-models';
import UsersPanelView from '@/features/user/ui/users-panel/users-panel-view';

interface UsersTableSectionProps extends ComponentWithPlotOptionsProps {
    userTableRows: UserDetails[];
    assignableRoles: UserRole[];
}

export default function UsersTableSection({
    userTableRows,
    plotOptions,
    assignableRoles,
}: UsersTableSectionProps) {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="users-table-title">
            <h1 id="users-table-title" className="h2">
                Tabela kont działkowców
            </h1>
            <DecorativeLine variant="forHeading" />

            <UsersPanelView
                userTableRows={userTableRows}
                plotOptions={plotOptions}
                assignableRoles={assignableRoles}
            />
        </PageSection>
    );
}
