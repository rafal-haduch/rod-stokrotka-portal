export function getTodayInWarsaw() {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Warsaw',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(new Date());

    const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));

    return `${date.year}-${date.month}-${date.day}`;
}
