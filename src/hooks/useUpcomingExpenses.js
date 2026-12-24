import { useState, useEffect } from "react";

import { useAuth } from './useAuth'

import { getUpcomingExpenses } from '../services/transactionService'

import {
    getUpcomingEndDate,
    calculateDashboardSummary,
    calculateUpcomingSummary
 } from '../utils/dashboard';

 import { toLocalDateString } from '../utils/dates';

 export function useUpcomingExpenses(days = 7) {

    const { user } = useAuth();

    const userId = user?.id;

    const [transactions, setTransactions] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    const [refreshKey, setRefreshKey] = useState(0);

    const [today, setToday] = useState(
        () => toLocalDateString()
    );

    useEffect(() => {
        const timer = setInterval(() => {
            setToday(toLocalDateString());
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        let active = true;

        async function loadExpenses() {

            setLoading(true);
            setError('');

            try {

                const data = userId
                    ? await getUpcomingExpenses(
                        userId,
                        getUpcomingEndDate(days)
                    )
                    : [];

                    if (active) {
                        setTransactions(data)
                    }
            } catch {
                if(active) {

                    setTransactions([]);

                    setError(
                        'Não foi possível carregar os vencimentos.'
                    );
                }
            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        loadExpenses();

        return () => {
            active = false;
        };
    }, [userId, days, today, refreshKey]);

    function reload() {

        setLoading(true);

        setRefreshKey(
            (previous) => previous + 1
        );
    }

    const summary = calculateUpcomingSummary(
        transactions,
        today
    );

    return {
        transactions,
        summary,
        today,
        loading,
        error,
        reload
    };
 }