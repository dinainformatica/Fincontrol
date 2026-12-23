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