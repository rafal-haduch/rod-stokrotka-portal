import { PlotsAssignedToUser } from '@/features/user/domain/user-types';
import { cn } from '@/lib/cn';

interface AssignedPlotsListToUserProps {
    plots: PlotsAssignedToUser['leasePlots'] | PlotsAssignedToUser['jointlyUsedPlots'];
    centerItems?: boolean;
}

/** Displays a user's assigned plots as a compact list. */
export default function AssignedPlotsListToUser({
    plots,
    centerItems = false,
}: AssignedPlotsListToUserProps) {
    if (plots.length === 0) return <span>—</span>;

    return (
        <ul className={cn('flex gap-1', centerItems ? 'justify-center' : 'justify-start')}>
            {plots.map((plot) => (
                <li key={plot.id} className="px-1.5 py-0.5">
                    {plot.number}
                </li>
            ))}
        </ul>
    );
}
