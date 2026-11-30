import { cn } from '@/shared/utils/cn';

import { BoardPosition, CommitteePosition, GovernanceMember, OtherRole } from '@/data/governance';

import AnimateOnView from '@/components/layout/animated-h2';

interface GovernanceSectionProps {
    title: string;
    members: GovernanceMember<BoardPosition | CommitteePosition | OtherRole>[];
    numbered?: boolean;
}

export function GovernanceSection({ title, members, numbered = true }: GovernanceSectionProps) {
    return (
        <section>
            <AnimateOnView>
                <h2>{title}:</h2>
            </AnimateOnView>
            <dl className="mb-10 [counter-reset:members]">
                {members.map((member) => (
                    <div
                        key={member.name}
                        className={cn(
                            'flex justify-center gap-1',
                            numbered
                                ? '[counter-increment:members] before:mr-1 before:content-[counter(members)]'
                                : ''
                        )}
                    >
                        <dt>{member.name}</dt> {'-'} <dd>{member.position}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
