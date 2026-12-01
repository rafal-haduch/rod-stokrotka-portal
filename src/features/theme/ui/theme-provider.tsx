'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import {
    getThemeModePreference,
    setThemeModePreference,
} from '@/features/theme/infrastructure/theme-preference-storage';
import { applyThemeToDocument } from '@/features/theme/infrastructure/apply-theme-to-document';

import type { Theme, ThemeMode } from '@/features/theme/domain/theme-model';
import { resolveActiveTheme } from '@/features/theme/domain/resolve-active-theme';

import { ThemeContext } from '@/features/theme/ui/theme-context';

/** Provides theme state and actions to the application. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [themeMode, updateThemeMode] = useState<ThemeMode>('seasonal');
    const [activeTheme, setActiveTheme] = useState<Theme>(resolveActiveTheme('seasonal'));
    const [initialized, setInitialized] = useState(false);

    // Load the saved mode; seasonal mode is the default.
    useEffect(() => {
        let prefTheme = getThemeModePreference();

        if (prefTheme == null) {
            updateThemeMode('seasonal');
            setThemeModePreference('seasonal');
            prefTheme = 'seasonal';
        }

        updateThemeMode(prefTheme);
        setActiveTheme(resolveActiveTheme(prefTheme));

        setInitialized(true);
    }, []);

    useEffect(() => {
        applyThemeToDocument(activeTheme);
    }, [activeTheme]);

    /** Saves the mode and resolves its active theme. */
    const setThemeMode = useCallback((mode: ThemeMode) => {
        setThemeModePreference(mode);
        updateThemeMode(mode);
        setActiveTheme(resolveActiveTheme(mode));
    }, []);

    /** Memoizes the context value for consumers. */
    const value = useMemo(
        () => ({
            themeMode,
            setThemeMode,
            activeTheme,
            setActiveTheme,
        }),
        [activeTheme, setThemeMode, themeMode]
    );

    if (!initialized) return null;

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
