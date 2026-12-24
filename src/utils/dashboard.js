import { Label } from 'recharts';
import { toCents } from './currency';

import { toLocalDateString } from './dates';

export function calculateDashboardSummary(
    incomeSummary,
    expenseSummary
) {

    return {

        totalIncome: incomeSummary.total,
        totalExpense: expenseSummary.total,

        received: incomeSummary.completed,
        paid: expenseSummary.completed,

        receivable: incomeSummary.pending,
        payable: expenseSummary.pending,

        overdueIncome: incomeSummary.overdue,
        overdueExpense: expenseSummary.overdue,

        expectedBalance: (
            toCents(incomeSummary.total) -
            toCents(expenseSummary.total)
        ) / 100,

        realizedBalance: (
            toCents(incomeSummary.completed) -
            toCents(expenseSummary.completed)
        ) / 100
    };
}

export function getFinancialComparisonData(summary) {
    return [
        {
            name: 'Receitas',
            expected: summary.totalIncome,
            realized: summary.received
        },
        {
            name: 'Despesas',
            expected: summary.totalExpense,
            realized: summary.paid
        }
    ];
}

export function getExpenseByCategoryDate(transactions) {
    const grouped = transactions.reduce(
        (accumulador, transaction) => {

            const category = transaction.category;

            const categoryId = category?.id ?? 'uncategorized';

            const categoryName = category?.name || 'Sem categoria';

            const categoryColor = category?.color || '#94a3b8';

            if (!accumulador[categoryId]) {

                accumulador[categoryId] = {
                    id: categoryId,
                    name: categoryName,
                    color: categoryColor,
                    totalCent: 0
                };
            }

            accumulador[categoryId].totalCent += toCents(transaction.amount);

            return accumulador;
        },
        Object.create(null)
    );

    const categories = Object.values(grouped);

    const totalCents = categories.reduce(
        (sum, category) => sum + category.totalCent,
        0
    );

    return categories
        .filter((category) => category.totalCent > 0)
        .map((category) => ({
            id: category.id,
            name: category.name,
            color: category.color,

            value: category.totalCent / 100,

            percentage: totalCents > 0
                ? (category.totalCent / totalCents) * 100
                : 0
        }))
        .sort((a, b) => b.value - a.value);
}

export function getUpcomingEndDate(days = 7) {

    const date = new Date();

    date.setDate(
        date.getDate() + days
    );

    return toLocalDateString(date);
}


export function getDueDateStatus(
    dueDate,
    today = toLocalDateString()
) {

    const due = Date.parse(
        `${dueDate}T00:00:00Z`
    );

    const current = Date.parse(
        `${today}T00:00:00Z`
    );

    const difference = Math.round(
        (due - current) / 86400000
    );

    if (difference < 0) {

        const days = Math.abs(difference);

        return {
            label: days === 1
                ? 'Vencida há 1 dia'
                : `Vencida há ${days} dias`,
            variant: 'danger'
        };
    }

    if (difference === 0) {

        return {
            label: 'Vence hoje',
            variant: 'warning'
        };
    }

    return {
        label: difference === 1
            ? 'Vence amanhã'
            : `Em ${difference} dias`,

        variant: difference <= 3
            ? 'warning'
            : 'default'
    };
}


export function calculateUpcomingSummary(
    transactions,
    today = toLocalDateString()
) {

    return transactions.reduce(
        (summary, transaction) => {

            const amount = toCents(
                transaction.amount
            );

            if (transaction.due_date < today) {

                summary.overdueCents += amount;
                summary.overdueCount += 1;
            } else {

                summary.upcomingCents += amount;
                summary.upcomingCount += 1;
            }

            return summary;
        },

        {
            overdueCents: 0,
            overdueCount: 0,
            upcomingCount: 0,
            upcomingCents: 0
        }
    );
}