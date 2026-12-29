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

// Ordenar lançamentos por situação e vencimento
export function sortTransactions(transactions) {

    function getPriority(transaction) {

        if(transaction.status === 'completed') {
            return 2;
        }

        if (isOverdue(transaction)) {
            return 0;
        }

        return 1;
    }

    return [...transactions].sort((a, b) => {

        const priorityA = getPriority(a);

        const priorityB = getPriority(b);

        // Ordenar pela situação
        if(priorityA !== priorityB) {
            return priorityA - priorityB;
        }

        // Ordenar pela data de vencimento
        const dateA = a.due_date || '9999-12-31';

        const dateB = b.due_date || '9999-12-31';

        return dateA.localeCompare(dateB);
    });
}