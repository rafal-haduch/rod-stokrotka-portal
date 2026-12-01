import type { Season, Theme, ThemeMode } from '@/features/theme/domain/theme-model';

function getSeason(date = new Date()): Season {
    const year = date.getFullYear();

    const springStartDate = new Date(year, 2, 21); // March 21 (the calendar start of spring)
    const summerStartDate = new Date(year, 5, 22); // June 22 (the calendar start of summer)
    const autumnStartDate = new Date(year, 8, 23); // September 23 (the calendar start of autumn)
    const winterStartDate = new Date(year, 11, 22); // December 22 (the calendar start of winter)

    if (date >= springStartDate && date < summerStartDate) return 'spring';
    if (date >= summerStartDate && date < autumnStartDate) return 'summer';
    if (date >= autumnStartDate && date < winterStartDate) return 'autumn';
    return 'winter';
}

/** Resolves the theme for the selected mode and current season. */
export function resolveActiveTheme(mode: ThemeMode): Theme {
    return mode === 'seasonal' ? getSeason(new Date()) : 'default';
}
