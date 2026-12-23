'use client';

import { cn } from '@/lib/cn';

import Modal from '@/components/ui/modal';

import { seasons, type Season } from '@/features/theme/domain/theme-model';
import { useTheme } from '@/features/theme/ui/use-theme';
import ThemeModeToggle from '@/features/theme/ui/theme-mode-toggle';

const seasonalThemeLabels: Record<Season, string> = {
    spring: 'Wiosna',
    summer: 'Lato',
    autumn: 'Jesień',
    winter: 'Zima',
};

interface SeasonalThemeOption {
    id: Season;
    label: string;
}

/** Seasonal theme options with Polish labels. */
const seasonalThemeOptions: readonly SeasonalThemeOption[] = [
    ...seasons.map((s) => ({
        id: s,
        label: seasonalThemeLabels[s],
    })),
];

interface ThemeSelectorModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ThemeSelectorModal({ isOpen, onClose }: ThemeSelectorModalProps) {
    const { themeMode, activeTheme, setActiveTheme } = useTheme();

    const isSeasonalThemeModeEnabled = themeMode === 'seasonal';

    const modalLabel = isSeasonalThemeModeEnabled
        ? 'Wybierz motyw sezonowy'
        : 'Włącz motyw sezonowy aby móc wybrać';

    return (
        <Modal
                isOpen={isOpen}
                onClose={onClose}
                size="small"
                ariaLabelledBy="theme-selector-modal-title"
                panelClassName="bg-linear-to-br from-surface-gradient-from to-surface-gradient-to text-surface-content border-2 border-surface-border"
            >
                <div className="flex w-full flex-col gap-4 pt-4 text-center">
                    <ThemeModeToggle />
                    <fieldset className="w-full">
                        <legend id="theme-selector-modal-title" className="mx-auto mb-4">
                            {modalLabel}
                        </legend>
                        <div className="mx-auto grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
                            {seasonalThemeOptions.map((t) => (
                                <label
                                    key={t.id}
                                    className={cn(
                                        'group border-surface-border/50 relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white/30 p-2 text-sm font-medium shadow-sm transition duration-200',
                                        'hover:border-surface-border hover:-translate-y-0.5 hover:shadow-md',
                                        'has-checked:border-surface-border has-checked:bg-white/70 has-checked:shadow-md',
                                        'has-focus-visible:outline-surface-border has-focus-visible:outline-2 has-focus-visible:outline-offset-2',
                                        !isSeasonalThemeModeEnabled &&
                                            'cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-sm'
                                    )}
                                >
                                    <input
                                        type="radio"
                                        name="theme"
                                        checked={activeTheme === t.id}
                                        onChange={() => setActiveTheme(t.id)}
                                        disabled={!isSeasonalThemeModeEnabled}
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
