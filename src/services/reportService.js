import { supabase } from './supabase';

import { validateReportPeriod } from '../utils/reports';

const PAGE_SIZE = 100;

// Consultar lançamentos do período
export async function getReportTransactions(
    userId,
    startDate,
    endDate
) {
    
    if (!userId) {
        throw new Error(
            'Usuário não identificado.'
        );
    }

    const validationError = validateReportPeriod({
        startDate,
        endDate
    });

    if(validationError) {
        throw new Error(validationError);
    }

    const transactions = [];

    let offset = 0;

    while (true) {
        const { data, error } = await supabase
            .from('transactions')
            .select(`
                    *,
                    category:categories!transactions_category_fk (
                        id,
                        name,
                        color,
                        icon
                    )
                `)
                .eq('user_id', userId)
                .in('type', [
                    'income',
                    'expense'
                ])
                .gte('due_date', startDate)
                .lte('due_date', endDate)
                .order('due_date', {
                    ascending: true
                })
                .order('id', {
                    ascending: true
                })
                .range(
                    offset,
                    offset + PAGE_SIZE - 1
                );

                if (error) {
                    throw error;
                }

                const records = data ?? [];

                transactions.push(...records);

                if (records.length < PAGE_SIZE) {
                    break
                }

                offset += PAGE_SIZE;
    }

    return transactions;
}

// Consultar dados financeiros dos relatórios
export async function getReportData(
    userId,
    period
) {

    const transactions = await getReportTransactions(
        userId,
        period.startDate,
        period.endDate
    );

    const incomes = transactions.filter(
        (item) => item.type === 'income'
    );

    const expenses = transactions.filter(
        (item) => item.type === 'expense'
    );

    return {
        transactions,
        incomes,
        expenses
    };
}