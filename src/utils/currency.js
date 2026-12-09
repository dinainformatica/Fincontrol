const currencyFormatter = new Intl.NumberFormat(
    'pt-BR',
    {
        style: 'currency',
        currency: 'BRL'
    }
);

export function formatCurrency(value) {
    return currencyFormatter.format(Number(value));
}

export function toCents(value) {
    return Math.round(Number(value) * 100);
}