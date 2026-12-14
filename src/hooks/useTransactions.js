import { useState, useEffect } from "react";

import { useAuth } from './useAuth'

import {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction
} from '../services/transactionService'

import {
    toLocalDateString, isOverdue
} from '../utils/dates'

import { toCents } from "../utils/currency";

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
        setRefreshKey((previous) => previous + 1);
    }

    async function addTransaction(transaction) {
        await createTransaction({
            ...transaction,
            type,
            user_id: userId
        });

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
    const totalCents = transactions.reduce(
        (sum, transaction) => sum + toCents(transaction.amount), 0
    );

    const completedCents = transactions
        .filter(
            (transaction) => transaction.status === 'completed'
        )

        .reduce(
            (sum, transaction) => sum + toCents(transaction.amount), 0
        );

    const overdueCents = transactions
        .filter(
            (transaction) => isOverdue(transaction)
        )
        .reduce(
            (sum, transaction) => 
                sum + toCents(transaction.amount),
            0
        )

    const summary = {
        total: totalCents / 100,

        completed: completedCents / 100,

        pending: (totalCents - completedCents) / 100,

        overdue: overdueCents / 100
    };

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