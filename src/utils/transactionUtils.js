import { toCents } from './currency';

import { isOverdue, addMonthsToDate } from './dates';

// Normalizar textos para pesquisa

export function normalizeText(value = '') {

    return String(value)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('pt-BR')
        .trim();
}

// Filtrar lançamentos
export function filterTransactions(
    transactions,
    filters = {}
) {

    const {
        search = '',
        categoryId = 'all',
        status = 'all'
    } = filters;

    const normalizedSearch = normalizeText(search);

    return transactions.filter((transaction) => {

        const matchesSearch = 
            normalizeText(transaction.description)
            .includes(normalizedSearch);

        const matchesCategory = categoryId === 'all' || transaction.category_id === categoryId;

        const matchesStatus = status === 'all' ? true : status === 'overdue' ? isOverdue(transaction) : transaction.status === status;

        return (
            matchesSearch && 
            matchesCategory && 
            matchesStatus
        )
    });
}

// Calcular indicadores financeiros
export function calculateTransactionSummary(
    transactions
) {

    const result = transactions.reduce(
        
        (summary, transaction) => {

            const amount = toCents(
                transaction.amount
            );

            summary.total += amount;

            if(transaction.status === 'completed') {
                summary.completed += amount;
            } else {
                summary.pending += amount;

                if(isOverdue(transaction)) {
                    summary.overdue += amount;
                }
            }

            return summary;
        },

        {
            total: 0,
            completed: 0,
            pending: 0,
            overdue: 0
        }
    );

    return {
        total: result.total / 100,
        completed: result.completed / 100,
        pending: result.pending / 100,
        overdue: result.overdue / 100
    }
}

export function buildRecurringTransactions(
    transaction,
    type,
    count
) {
    const quantity = Number(count);

    if(
        !Number.isInteger(quantity) || quantity < 2 || quantity > 24
    ) {
        throw new Error(
            'Quantidade de recorrências inválida.'
        );
    }

    const recurrenceId = crypto.randomUUID();

    return Array.from(
        { length: quantity},

        (_, index) => ({
            ...transaction,
            type,

            due_date: addMonthsToDate(
                transaction.due_date,
                index
            ),

            status: index === 0
                ? transaction.status
                : 'pending',

            payment_date: index === 0
                ? transaction.payment_date
                : null,

            recurrence_id: recurrenceId,

            recurrence_number: index + 1,

            recurrence_total: quantity
        })
    );
}