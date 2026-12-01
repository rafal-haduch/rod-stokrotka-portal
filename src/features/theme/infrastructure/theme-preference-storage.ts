import type { ThemeMode } from '@/features/theme/domain/theme-model';

/** localStorage key for the theme mode. */
const THEME_MODE_STORAGE_KEY = 'themeMode';

const THEME_MODES = ['base', 'seasonal'] as const satisfies readonly ThemeMode[];

function isThemeModeValue(value: string): value is ThemeMode {
    return THEME_MODES.includes(value as ThemeMode);
}

/** Reads the saved mode; returns `null` if unset and `undefined` during SSR. */
export function getThemeModePreference(): ThemeMode | null | undefined {
    if (typeof window === 'undefined') {
        console.warn(
            'getThemeModePreference() can only be used in a client component.'
        );
        return undefined;
    }

    const value = localStorage.getItem(THEME_MODE_STORAGE_KEY);

    if (value === null || !isThemeModeValue(value)) return null;

    return value;
}

/** Saves the theme mode in localStorage. */
export function setThemeModePreference(pref: ThemeMode) {
    if (typeof window === 'undefined') {
        console.warn(
            'setThemeModePreference() can only be used in a client component.'
        );
        return; // SSR has no browser storage.
    }

    localStorage.setItem(THEME_MODE_STORAGE_KEY, String(pref));
}
