import { toLocalDateString } from './dates';

export const REPORT_PERIODS = [
    {
        value: 'current-month',
        label: 'Este mês'
    },
    {
        value: 'previous-month',
        label: 'Mês anterior'
    },
    {
        value: 'last-6-months',
        label: 'Últimos 6 meses'
    },
    {
        value: 'current-year',
        label: 'Este ano'
    },
    {
        value: 'custom',
        label: 'Personalizado'
    }
];

export const DEFAULT_REPORT_PERIOD = 'last-6-months';

export function getReportPeriod(
    present = DEFAULT_REPORT_PERIOD,
    referenceDate = new Date()
) {

    const year = referenceDate.getFullYear();
    const month = referenceDate.getMonth();

    let startDate;
    let endDate;

    switch (present) {

        case 'current-month':
        startDate = new Date(year, month, 1);
        endDate = new Date(year, month + 1, 0);

        break;

        case 'previous-month':
            startDate = new Date(year, month - 1, 1);
            endDate = new Date(year, month, 0);

            break;
        
        case 'last-3-months':
            startDate = new Date(year, month - 2, 1);
            endDate = new Date(year, month + 1, 0);

            break;

        case 'last-6-months':
            startDate = new Date(year, month - 5, 1);
            endDate = new Date(year, month + 1, 0);

            break;
        
        default: 
            startDate = new Date(year, month, 1);
            endDate = new Date(year, month + 1, 0);
    }

    return {
        present,
        startDate: toLocalDateString(startDate),
        endDate: toLocalDateString(endDate)
    };
}

export function validateReportPeriod(period) {

    const { startDate, endDate } = period;

    if(!startDate || !endDate) {
        return 'Informe as datas inicial e final.';
    }

    if (startDate > endDate) {
        return 'Data inicial não pode ser posterior à data final.';
    }

    return '';
}