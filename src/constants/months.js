export const MONTHS = [
    { value: 1, label: 'Janeiro' },
    { value: 2, label: 'Fevereiro' },
    { value: 3, label: 'Março' },
    { value: 4, label: 'Abril' },
    { value: 5, label: 'Maio' },
    { value: 6, label: 'Junho' },
    { value: 7, label: 'Julho' },
    { value: 8, label: 'Agosto' },
    { value: 9, label: 'Setembro' },
    { value: 10, label: 'Outubro' },
    { value: 11, label: 'Novembro' }, 
    { value: 12, label: 'Dezembro'} 
];

export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

export const YEARS = Array.from(
    { length: MAX_YEAR - MIN_YEAR + 1 },
    (_, index) => ({
        value: MIN_YEAR + index,
        label: String(MIN_YEAR + index)
    })
);