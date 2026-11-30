import { SEO } from '@/config/seo';

import {
    governanceElectedOn,
    associationBoard,
    auditCommittee,
    arbitrationCommittee,
    others,
} from '@/data/governance';

import DecorativeLine from '@/components/layout/decorative-line';

import { GovernanceSection } from './_components/governance-section';

export const metadata = SEO.GOVERNANCE;

export default function GovernanceAssociation() {
    return (
        <>
            <header>
                <h1>Władze</h1>
                <DecorativeLine variant="forHeading" />
                <p className="mb-12 text-center">
                    Poniższy skład zarządu wybrano dnia:{' '}
                    <time dateTime={governanceElectedOn}>{governanceElectedOn}</time>
                </p>
            </header>
            <GovernanceSection title="Zarząd" members={associationBoard} />
            <GovernanceSection title="Komisja Rewizyjna" members={auditCommittee} />
            <GovernanceSection title="Komisja Rozjemcza" members={arbitrationCommittee} />
            <DecorativeLine variant="forContent" />
            <GovernanceSection title="Pozostali" members={others} numbered={false} />
        </>
    );
}
