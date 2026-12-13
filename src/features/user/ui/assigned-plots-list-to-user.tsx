import { PlotsAssignedToUser } from '@/features/user/domain/user-types';

/** Displays a user's assigned plots as a compact list. */
export default function AssignedPlotsListToUser({
    plots,
}: {
    plots: PlotsAssignedToUser['leasePlots'] | PlotsAssignedToUser['jointlyUsedPlots'];
}) {
    if (plots.length === 0) return <span>—</span>;

    return (
        <ul className="flex flex-wrap gap-1">
            {plots.map((plot) => (
                <li key={plot.id} className="px-1.5 py-0.5">
                    {plot.number}
                </li>
            ))}
        </ul>
    );
}
