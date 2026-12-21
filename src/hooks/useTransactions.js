import { useState, useEffect } from "react";

import { useAuth } from './useAuth'

import {
    getTransactions,
    createTransaction,
    createTransactions,
    updateTransaction,
    deleteTransaction
} from '../services/transactionService'

import { 
    calculateTransactionSummary, 
    buildRecurringTransactions 
} from '../utils/transactionUtils'

import {
    toLocalDateString
} from '../utils/dates'

export function useTransactions(type, year, month) {

    const { user } = useAuth();

    const userId = user?.id;

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        async function loadTransations() {

            setLoading(true);
            setError('');

            try {
                const data = userId
                    ? await getTransactions(
                        userId,
                        type,
                        year,
                        month
                    )
                    : [];
                if (active) {
                    setTransactions(data)
                }

            } catch {
                if (active) {
                    setTransactions([]);

                    setError(
                        'Não foi possível carregar os lançamentos.'
                    )
                }
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        loadTransations();

        return () => {
            active = false;
        };

    }, [userId, type, year, month, refreshKey]);

    function reload() {
        setLoading(true);

        setRefreshKey((previous) => previous + 1);
    }

    async function addTransaction(
        transaction, 
        recurrenceCount = 1
    ) {

        const quantity = Number(recurrenceCount);

        if (
            !Number.isInteger(quantity) || 
            quantity < 1 || 
            quantity > 24
            
        ) {
            throw new Error(
                'Quantidade de lançamentos inválida.'
            )
        }

        if (quantity > 1) {
            const recurringTransactions = buildRecurringTransactions(
                transaction,
                type,
                quantity
            );

            await createTransactions(recurringTransactions);
            
        } else {
            await createTransaction({
                ...transaction,
                type
            })
        }

        reload();
    }

    async function editTransaction(id, transaction) {

        await updateTransaction(id, transaction);

        reload();
    }

    async function removeTransaction(id) {
        await deleteTransaction(id);

        reload();
    }

    async function toggleTransactionStatus(transaction) {

        const isCompleted = transaction.status === 'completed';

        await updateTransaction(transaction.id, {

            status: isCompleted
                ? 'pending'
                : 'completed',

            payment_date: isCompleted
                ? null
                : toLocalDateString()
        });

        reload();
    }

    // Calcular os valores financeiros
    const summary =
        calculateTransactionSummary(transactions);

    return {
        transactions,
        summary,
        loading,
        error,
        reload,
        addTransaction,
        editTransaction,
        removeTransaction,
        toggleTransactionStatus
    }
}