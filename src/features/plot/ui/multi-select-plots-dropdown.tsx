'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/cn';

interface Option {
    id: number;
    label: string;
    disabled?: boolean;
}

interface Props {
    id: string; //html attribute
    name: string; //html form field
    options: Option[]; // lista dostępnych opcji
    initialSelectedIds?: number[]; // już przypisane
    className?: string;
    onSelectionChange?: (selectedIds: number[]) => void;
    ariaInvalid?: boolean;
    ariaDescribedBy?: string;
}

export function MultiSelectPlotsDropdown({
    id,
    name,
    options,
    initialSelectedIds = [],
    className,
    onSelectionChange,
    ariaInvalid,
    ariaDescribedBy,
}: Props) {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState<number[]>(initialSelectedIds);
    const ref = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    function toggle(id: number) {
        const next = selected.includes(id)
            ? selected.filter((selectedId) => selectedId !== id)
            : [...selected, id];
        setSelected(next);
        onSelectionChange?.(next);
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
        if (e.key === 'Escape' && open) {
            setOpen(false);
            triggerRef.current?.focus();
        }
    }

    // Click outside the component
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const selectedLabels = options.filter((o) => selected.includes(o.id)).map((o) => o.label);

    return (
        <div ref={ref} className="relative w-full min-w-0" onKeyDown={handleKeyDown}>
            {/* trigger */}
            <button
                ref={triggerRef}
                id={id}
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls={`${id}-options`}
                aria-invalid={ariaInvalid || undefined}
                aria-describedby={ariaDescribedBy}
                className={cn(
                    'bg-theme-bg-primary border-surface-border w-full hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2',
                    className
                )}
            >
                <span className="flex min-w-0 items-center justify-between gap-2">
                    <span
                        className={cn(
                            'min-w-0 truncate',
                            selected.length === 0 ? 'text-foreground-muted' : ''
                        )}
                    >
                        {selected.length === 0 ? 'wybierz działki...' : selectedLabels.join(', ')}
                    </span>
                    <ChevronDown
                        aria-hidden="true"
                        className={cn(
                            'h-4 w-4 shrink-0 transition-transform',
                            open && 'rotate-180'
                        )}
                    />
                </span>
            </button>

            {/* dropdown */}
            {open && (
                <div
                    id={`${id}-options`}
                    className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md border bg-white shadow"
                >
                    {options.map((opt) => (
                        <label
                            key={opt.id}
                            className={`flex items-center gap-2 px-3 py-1 text-slate-700 ${opt.disabled ? 'opacity-50' : 'cursor-pointer hover:bg-gray-100'}`}
                        >
                            <input
                                type="checkbox"
                                disabled={opt.disabled}
                                checked={selected.includes(opt.id)}
                                onChange={() => toggle(opt.id)}
                            />
                            {opt.label}
                        </label>
                    ))}
                </div>
            )}

            {/* hidden inputs */}
            {selected.map((id) => (
                <input key={id} type="hidden" name={name} value={id} />
            ))}
        </div>
    );
}
