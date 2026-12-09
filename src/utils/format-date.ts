export function formatDate(date: Date | string | null | undefined) {
    if (date == null) return '—';

    return new Date(date).toLocaleDateString('pl-PL');
}
