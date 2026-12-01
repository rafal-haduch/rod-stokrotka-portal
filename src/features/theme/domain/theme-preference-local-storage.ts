/**
 * Key used in localStorage to store seasonal theme preference.
 */
const STORAGE_KEY = 'seasonalThemesEnabled';

/**
 * Reads the user's seasonal theme preference from localStorage.
 *
 * @returns
 * - `true`  → seasonal themes enabled
 * - `false` → seasonal themes disabled
 * - `null`  → preference not yet set (first visit)
 * - `undefined` → during SSR
 */
export function getSeasonalThemePreference(): boolean | null | undefined {
    if (typeof window === 'undefined') {
        console.warn(
            'The getSeasonalThemePreference() function can only be used in the client component.'
        );
        return undefined;
    }

    const value = localStorage.getItem(STORAGE_KEY);
    if (value === null) return null;

    return value === 'true';
}

/**
 * Save the user's seasonal theme preference in localStorage.
 *
 * @param enabled - Whether seasonal themes should be enabled.
 */
export function setSeasonalThemePreference(enabled: boolean) {
    if (typeof window === 'undefined') {
        console.warn(
            'The setSeasonalThemePreference() function can only be used in the client component.'
        );
        return; //NOTE: Does nothing if used on SSR.
    }

    localStorage.setItem(STORAGE_KEY, String(enabled));
}
