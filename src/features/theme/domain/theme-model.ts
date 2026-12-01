export const seasons = ['spring', 'summer', 'autumn', 'winter'] as const;

export type Season = (typeof seasons)[number];

export type ThemeMode = 'base' | 'seasonal';

export type Theme = 'default' | Season;

type ThemeClassName = `theme-${Theme}`;

/** CSS theme classes that can be applied to the document root. */
export const allThemeClassNames: readonly ThemeClassName[] = [
    'theme-default',
    'theme-spring',
    'theme-summer',
    'theme-autumn',
    'theme-winter',
];

/** Maps themes to their document root CSS classes. */
export const themeClassNameByTheme: Record<Theme, ThemeClassName> = {
    default: 'theme-default',
    spring: 'theme-spring',
    summer: 'theme-summer',
    autumn: 'theme-autumn',
    winter: 'theme-winter',
};
