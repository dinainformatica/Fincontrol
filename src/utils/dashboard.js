import { toCents } from './currency';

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

            if(!accumulador[categoryId]) {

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