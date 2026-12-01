import {
    allThemeClassNames,
    themeClassNameByTheme,
    type Theme,
} from '@/features/theme/domain/theme-model';

/** Applies a theme class to the document root. */
export function applyThemeToDocument(theme: Theme) {
    const themeClassName = themeClassNameByTheme[theme];

    document.documentElement.classList.remove(...allThemeClassNames);
    document.documentElement.classList.add(themeClassName);
}
