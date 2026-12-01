import { useContext } from 'react';

import { ThemeContext } from '@/features/theme/ui/theme-context';

/** Returns theme state and actions; requires `ThemeProvider`. */
export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme() must be used inside ThemeProvider!');
    return ctx;
}
