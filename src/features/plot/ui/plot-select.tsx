import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

interface PlotSelectProps {
    id: string;
    name: string;
    options: PlotMinimalReference[];
    defaultValue?: number;
    required?: boolean;
    disabled?: boolean;
    placeholder?: string;
    className?: string;
}

/** Native select that displays plot numbers and submits the selected plot ID. */
export function PlotSelect({
    id,
    name,
    options,
    defaultValue,
    required = false,
    disabled = false,
    placeholder = 'Wybierz działkę',
    className = 'input-form w-full min-w-0',
}: PlotSelectProps) {
    return (
        <select
            id={id}
            name={name}
            defaultValue={defaultValue ?? ''}
            required={required}
            disabled={disabled}
            className={className}
        >
            <option value="" disabled>
                {placeholder}
            </option>
            {options.map((plot) => (
                <option key={plot.id} value={plot.id}>
                    {plot.number}
                </option>
            ))}
        </select>
    );
}
