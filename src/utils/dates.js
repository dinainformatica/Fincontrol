export function toLocalDateString(date = new Date()) {
    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`
}

export function getMonthRange(
    year = new Date().getFullYear(),
    month = new Date().getMonth() + 1
) {
    const start = new Date(year, month -1, 1);
    const end = new Date(year, month, 1);

    return {
        start: toLocalDateString(start),
        end: toLocalDateString(end)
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
        transaction.due_date < toLocalDateString()
    );
}

export function getCurrentPeriod() {
    const now = new Date();

    return {
        month: now.getMonth() + 1,
        year: now.getFullYear()
    };
}

export function shiftMonth(year, month, amount) {

    const date = new Date(
        year,
        month - 1 + amount,
        1
    );

    return {
        month: date.getMonth() + 1,
        year: date.getFullYear()
    };
}

export function formatMonthYear(year, month) {

    return new Date(
        year,
        month - 1,
        1
    ).toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric'
    });
}

export function getDefaultDueDate(year, month) {

    const current = getCurrentPeriod();

    if(
        current.year === year &&
        current.month === month
    ) {

        return toLocalDateString();
    }

    return toLocalDateString(
        new Date(year, month - 1, 1)
    );
}

export function addMonthsToDate(value, amount) {
    const [year, month, day] = value.split('-').map(Number);

    const target = new Date(
        year,
        month - 1 + amount,
        1
    );

    const lastDay = new Date(
        target.getFullYear(),
        target.getMonth() + 1,
        0
    ).getDate();

    target.setDate(
        Math.min(day, lastDay)
    );

    return toLocalDateString(target);
}