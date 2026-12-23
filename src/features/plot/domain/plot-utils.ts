/**
 * Creates an obfuscated plot code from its number for use in public data,
 * such as fee tables, to avoid exposing the plot number.
 */
export function formatPlotCode(plotNumber: string) {
    if (plotNumber.length < 2) {
        return `D00${plotNumber}`;
    } else if (plotNumber.length < 3) {
        return `D0${plotNumber}`;
    } else {
        return `D${plotNumber}`;
    }
}
