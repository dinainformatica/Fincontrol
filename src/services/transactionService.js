import { supabase } from './supabase'

import { getMonthRange } from '../utils/dates';

// Consultar lançamentos
export async function getTransactions(
    userId,
    type,
    year,
    month
) {

    const { start, end } = getMonthRange(year, month);

    const { data, error } = await supabase
        .from('transactions')
        .select(`
                *,
                category: categories!transactions_category_fk (
                    id,
                    name,
                    color,
                    icon

                )
            `)
            .eq('user_id', userId)
            .eq('type', type)
            .gte('due_date', start)
            .lt('due_date', end)
            .order('due_date', { ascending: true});

        if (error) {
            throw error;
        }

        return data;
}


// Cadastrar Lançamento
export async function createTransaction(transaction) {
    const { data, error } = await supabase 
        from('transactions')
        .insert(transaction)
        .select()
        .single()

    if (error) {
        throw error;
    }

    return data;
}

// Atualizar lançamento
export async function updateTransaction(id, transaction)  {
    const { data, error } = await supabase
        .from('transactions')
        .update(transaction)
        .eq('id', id)
        .select()
        .single();

    if(error) {
        throw error;
    }

    return data;
}

// Excluir Lançamento
export async function deleteTransaction(id) {
    const { data, error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id)
        .select('id')
        .single();

    if(error) {
        throw error;
    }

    return data;

}