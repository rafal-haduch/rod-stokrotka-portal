'use client';

import { cn } from '@/shared/utils/cn';

import Modal from '@/components/ui/modal';

import { SEASONAL_THEME_OPTIONS } from '@/features/theme/domain/theme.constants';
import { useTheme } from '@/features/theme/ui/theme-provider';
import SeasonalThemesToggle from '@/features/theme/ui/themes-toggle';

interface ThemesSelectorModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ThemesSelectorModal({ isOpen, onClose }: ThemesSelectorModalProps) {
    const {
        activeTheme,
        setActiveTheme,
        isSeasonalThemeEnabled: seasonalThemeEnabled,
    } = useTheme();

    const label = seasonalThemeEnabled
        ? 'Wybierz motyw sezonowy:'
        : 'Włącz motywy sezonowe aby móc wybierać';

    return (
        <Modal
            open={isOpen}
            onClose={onClose}
            size="small"
            panelClassName="bg-linear-to-br from-surface-gradient-from to-surface-gradient-to text-surface-content border-2 border-surface-border"
        >
            <div className="flex w-full flex-col gap-4 pt-4 text-center">
                <SeasonalThemesToggle />
                <fieldset className="w-full">
                    <legend className="mx-auto mb-4">{label}</legend>
                    <div className="mx-auto grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
                        {SEASONAL_THEME_OPTIONS.map((t) => (
                            <label
                                key={t.id}
                                className={cn(
                                    'group border-surface-border/50 relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white/30 p-2 text-sm font-medium shadow-sm transition duration-200',
                                    'hover:border-surface-border hover:-translate-y-0.5 hover:shadow-md',
                                    'has-checked:border-surface-border has-checked:bg-white/70 has-checked:shadow-md',
                                    'has-focus-visible:outline-surface-border has-focus-visible:outline-2 has-focus-visible:outline-offset-2',
                                    !seasonalThemeEnabled &&
                                        'cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-sm'
                                )}
                            >
                                <input
                                    type="radio"
                                    name="theme"
                                    checked={activeTheme === t.id}
                                    onChange={() => setActiveTheme(t.id)}
                                    disabled={!seasonalThemeEnabled}
                                    aria-label={`${t.label} — motyw sezonowy`}
                                    className="sr-only"
                                />
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'flex size-5 items-center justify-center rounded-full border-2 border-current/30 transition-colors',
                                        'group-has-checked:border-surface-border group-has-checked:bg-surface-border group-has-checked:text-white'
                                    )}
                                >
                                    <span className="size-2.5 rounded-full bg-current opacity-0 group-has-checked:opacity-100" />
                                </span>
                                <span>{t.label}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>
            </div>
        </Modal>
    );
}
