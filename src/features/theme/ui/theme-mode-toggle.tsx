'use client';

import { Palette, PowerOff, SunSnow } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { useTheme } from '@/features/theme/ui/use-theme';

/** Toggles seasonal themes on or off. */
export default function ThemeModeToggle() {
    const { themeMode, setThemeMode } = useTheme();

    const isSeasonalThemeModeEnabled = themeMode === 'seasonal';

    return (
        <div className="flex flex-col items-center gap-2">
            <div title="Motywy wyglądu strony: domyślny lub sezonowy.">
                <Palette size={32} className="text-white" />
            </div>
            <button
                type="button"
                title={
                    isSeasonalThemeModeEnabled ? 'Wyłącz motyw sezonowy' : 'Włącz motyw sezonowy'
                }
                onClick={() => setThemeMode(isSeasonalThemeModeEnabled ? 'base' : 'seasonal')}
                className={cn(
                    'relative inline-flex h-5 w-10 items-center rounded-full',
                    'transition-colors hover:cursor-pointer',
                    'ring-2 ring-white',
                    isSeasonalThemeModeEnabled ? 'bg-white' : ''
                )}
            >
                <div
                    className={cn(
                        'absolute top-0 left-0 flex h-5 w-5 items-center justify-center rounded-full',
                        'bg-white',
                        'transition-transform',
                        isSeasonalThemeModeEnabled
                            ? 'border-color-surface-border translate-x-5 border-2'
                            : 'translate-x-0'
                    )}
                >
                    {isSeasonalThemeModeEnabled ? (
                        <SunSnow aria-hidden="true" className="h-4 w-4" />
                    ) : (
                        <PowerOff
                            aria-hidden="true"
                            className="text-foreground-brand-primary-accent h-4 w-4"
                        />
                    )}
                </div>
            </button>
        </div>
    );
}
