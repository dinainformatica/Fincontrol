import { toLocalDateString } from './dates';

import { toCents } from './currency';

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
        value: 'next-month',
        label: 'Próximo mês'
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

    if (present === 'next-month') {

        const year = referenceDate.getFullYear();
        const month = referenceDate.getMonth();

        const startDate = new Date(
            year,
            month + 1,
            1
        );

        const endDate = new Date(
            year,
            month + 2,
            0
        );

        return {
            present,
            startDate: toLocalDateString(startDate),
            endDate: toLocalDateString(endDate)
        };
    }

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

    if (!startDate || !endDate) {
        return 'Informe as datas inicial e final.';
    }

    if (startDate > endDate) {
        return 'Data inicial não pode ser posterior à data final.';
    }

    return '';
}

export function getMonthKey(date) {

    return date.slice(0, 7);

}

export function getMonthLabel(monthKey) {

    const [year, month] = monthKey
        .split('-')
        .map(Number);

    const date = new Date(
        year,
        month - 1,
        1
    );

    return new Intl.DateTimeFormat('pt-BR', {
        month: 'short',
        year: 'numeric'
    })

        .format(date)
        .replace('.', '')
        .replace(' de ', '/');
}

export function generateReportMonths(period) {

    const error = validateReportPeriod(period);

    if (error) {
        throw new Error(error);
    }

    const [startYear, startMonth] = period.startDate
        .split('-')
        .map(Number);

    const [endYear, endMonth] = period.endDate
        .split('-')
        .map(Number);

    const current = new Date(
        startYear,
        startMonth - 1,
        1
    );

    const end = new Date(
        endYear,
        endMonth - 1,
        1
    );

    const months = [];

    while (current <= end) {

        const year = current.getFullYear();

        const month = String(
            current.getMonth() + 1
        ).padStart(2, '0');

        const key = `${year}-${month}`;

        months.push({
            key,
            label: getMonthLabel(key),

            income: 0,
            expense: 0,

            received: 0,
            paid: 0,

            receivable: 0,
            payable: 0,

            expectedBalance: 0,
            realizedBalance: 0,

            accumulatedExpectedBalance: 0,
            accumulatedRealizedBalance: 0,

            transactionCount: 0
        });

        current.setMonth(
            current.getMonth() + 1
        );
    }

    return months;
}

export function groupTransactionsByMonth(
    transactions,
    period
) {

    const months = generateReportMonths(period);

    const monthMap = new Map(
        months.map((month) => [
            month.key,
            month
        ])
    );

    for (const transaction of transactions) {

        const date = transaction.due_date;

        if (!date) {
            continue;
        }

        if (
            date < period.startDate ||
            date > period.endDate
        ) {
            continue;
        }

        const key = getMonthKey(date);

        const month = monthMap.get(key);

        if (!month) {
            continue;
        }

        const amount = toCents(
            transaction.amount || 0
        );

        if (transaction.type === 'income') {

            month.income += amount;

            if (transaction.status === 'completed') {
                month.received += amount;
            } else {
                month.receivable += amount;
            }
        } else if (transaction.type === 'expense') {

            month.expense += amount;

            if (transaction.status === 'completed') {
                month.paid += amount;
            } else {
                month.payable += amount;
            }
        } else {
            continue;
        }

        month.transactionCount++;
    }

    let accumulatedExpected = 0;
    let accumulatedRealized = 0;

    return months.map((month) => {

        const expectedBalance = month.income - month.expense;

        const realizedBalance = month.received - month.paid;

        accumulatedExpected += expectedBalance;
        accumulatedRealized += realizedBalance;

        return {
            key: month.key,
            label: month.label,

            income: month.income / 100,
            expense: month.expense / 100,

            received: month.received / 100,
            paid: month.paid / 100,

            receivable: month.receivable / 100,
            payable: month.payable / 100,

            expectedBalance: expectedBalance / 100,

            realizedBalance: realizedBalance / 100,

            accumulatedExpectedBalance: accumulatedExpected / 100,
            accumulatedRealizedBalance: accumulatedRealized / 100,

            transactionCount: month.transactionCount
        };
    });
}

export function calculateSavingsRate(
    income,
    expense
) {

    const incomeCents = toCents(income);

    const expenseCents = toCents(expense);

    if (incomeCents <= 0) {
        return null;
    }

    const balance = incomeCents - expenseCents;

    return Number(
        (
            (balance / incomeCents) * 100
        ).toFixed(2)
    )
}

export function calculateReportSummary(monthlyDate) {

    const totals = monthlyDate.reduce(
        (accumulator, month) => {
            accumulator.totalIncome += toCents(
                month.income
            );

            accumulator.totalExpense += toCents(
                month.expense
            );

            accumulator.received += toCents(
                month.received
            );

            accumulator.paid += toCents(
                month.paid
            );

            accumulator.receivable += toCents(
                month.receivable
            );

            accumulator.payable += toCents(
                month.payable
            );

            accumulator.transactionCount += month.transactionCount;

            return accumulator;
        },

        {
            totalIncome: 0,
            totalExpense: 0,
            received: 0,
            paid: 0,
            receivable: 0,
            payable: 0,
            transactionCount: 0
        }
    );

    const totalIncome = totals.totalIncome / 100;

    const totalExpense = totals.totalExpense / 100;

    const received = totals.received / 100;

    const paid = totals.paid / 100;

    const expectedBalance = (
        totals.totalIncome - totalExpense
    ) / 100;

    const realizedBalance = (
        totals.received - totals.paid
    ) / 100;

    return {

        totalIncome,
        totalExpense,

        received,
        paid,

        receivable: totals.receivable / 100,

        payable: totals.payable / 100,

        expectedBalance,
        realizedBalance,

        expectedSavingsRate: calculateSavingsRate(
            totalIncome,
            totalExpense
        ),

        realizedSaveingsRate: calculateSavingsRate(
            received,
            paid
        ),

        transactionCount: totals.transactionCount,

        monthCount: monthlyDate.length
    };
}

export function getFinancialEvolutionData(
    monthlyData,
    mode = 'expected'
) {
    const isExpected = mode === 'expected';

    return monthlyData.map((month) => ({
        key: month.key,

        label: month.label,

        income: isExpected
            ? month.income
            : month.received,

        expense: isExpected
            ? month.expense
            : month.paid,

        balance: isExpected
            ? month.expectedBalance
            : month.realizedBalance
    }));
}

export function getBalanceEvolutionData(
    monthlyData,
    mode = 'expected'
) {
    
    const isExpected = mode === 'expected';

    return monthlyData.map((month) => ({
        key: month.key,
        label: month.label,

        income: isExpected
            ? month.income
            : month.received,

        expense: isExpected
            ? month.expense
            : month.paid,

        balance: isExpected
            ? month.expectedBalance
            : month.realizedBalance,

        accumulatedBalance: isExpected
            ? month.accumulatedExpectedBalance
            : month.accumulatedRealizedBalance
    }));
}

export function getExpenseCategoryData(
    transactions = [],
    mode = 'expected'
) {

    const categoryMap = new Map();

    let totalCents = 0;

    for (const transaction of transactions) {

        // Considerar somente despesas

        if (transaction.type !== 'expense') {
            continue;
        }

        // No modo realizado, considerar somente despesas pagas

        if (
            mode === 'realized' &&
            transaction.status !== 'completed'
        ) {
            continue;
        }

        const amount = toCents(transaction.amount || 0);

        if (amount <= 0) {
            continue;
        }

        const category = transaction.category;

        const categoryId =
            category?.id ??
            transaction.category_id ??
            'uncategorized';

        if (!categoryMap.has(categoryId)) {

            categoryMap.set(categoryId, {

                id: categoryId,

                name: category?.name || 'Sem categoria',

                color: category?.color || '#94a3b8',

                icon: category?.icon || null,

                amountCents: 0,

                transactionCount: 0

            });

        }

        const item = categoryMap.get(categoryId);

        item.amountCents += amount;

        item.transactionCount++;

        totalCents += amount;

    }

    const categories = Array.from(
        categoryMap.values()
    )
        .sort((a, b) => {

            return (
                b.amountCents - a.amountCents ||
                a.name.localeCompare(b.name, 'pt-BR')
            );

        })
        .map((category) => ({

            id: category.id,

            name: category.name,

            color: category.color,

            icon: category.icon,

            value: category.amountCents / 100,

            transactionCount: category.transactionCount,

            percentage: totalCents > 0
                ? (category.amountCents / totalCents) * 100
                : 0

        }));

    return {

        categories,

        total: totalCents / 100,

        categoryCount: categories.length,

        transactionCount: categories.reduce(
            (total, category) =>
                total + category.transactionCount,
            0
        )

    };

}