export function toLocaleDateString(date = new Date()) {
    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day};`
}

export function getMonthRange(
    year = new Date().getFullYear(),
    month = new Date().getMonth() + 1
) {
    const start = new Date(year, month -1, 1);
    const end = new Date(year, month, 1);

    return {
        start: toLocaleDateString(start),
        end: toLocaleDateString(end)
    };
}

export function formatDate(value) {
    if(!value) {
        return '-';
    }

    const [year, month, day] = value.split('-');

    return `${day}/${month}/${year}`;
}

export function isOverdue(transaction) {
    return (
        transaction.status === 'pending' &&
        transaction.due_date < toLocaleDateString()
    );
}