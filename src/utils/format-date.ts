export function formatDate(date: string) {
    const [year, month, day] = date.split('.');
    return `${day}.${month}.${year}`;
}

export function formatDateToString(date: Date | null) {
    return date ? date.toLocaleDateString('pl-PL') : '-';
}
