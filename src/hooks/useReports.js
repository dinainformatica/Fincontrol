
import {
    useState,
    useEffect,
    useCallback,
    useMemo
} from 'react';

import { supabase } from '../services/supabase';

import {
    getReportData
} from '../services/reportService';

import {
    groupTransactionsByMonth,
    calculateReportSummary
} from '../utils/reports'

const EMPTY_DATA = {
    transactions: [],
    incomes: [],
    expenses: []
};

export function useReports(period) {

    const { startDate, endDate } = period;

    const [result, setResult] = useState(null);

    const [refreshKey, setRefreshKey] = useState(0);

    const requestKey =
        `${startDate}:${endDate}:${refreshKey}`;

    const currentResult =
        result?.key === requestKey
            ? result
            : null;

    const data = currentResult?.data ?? EMPTY_DATA;

    const error = currentResult?.error ?? null;

    const loading = currentResult === null;

    const reload = useCallback(() => {

        setRefreshKey((previous) => previous + 1);

    }, []);

    useEffect(() => {

        let active = true;

        async function loadReports() {

            try {

                const {
                    data: { user },
                    error: authError
                } = await supabase.auth.getUser();

                if (authError) {
                    throw authError;
                }

                if (!user) {
                    throw new Error(
                        'Usuário não autenticado.'
                    );
                }

                if (!active) {
                    return;
                }

                const reportData = await getReportData(
                    user.id,
                    {
                        startDate,
                        endDate
                    }
                );

                if (!active) {
                    return;
                }

                setResult({
                    key: requestKey,
                    data: reportData,
                    error: null
                });

            } catch (err) {

                if (!active) {
                    return;
                }

                setResult({
                    key: requestKey,
                    data: EMPTY_DATA,
                    error:
                        err?.message ||
                        'Não foi possível carregar os relatórios.'
                });
            }
        }

        loadReports();

        return () => {
            active = false;
        };

    }, [
        startDate,
        endDate,
        requestKey
    ]);

    const monthlyData = useMemo(() => {
        if(loading || error) {
            return [];
        }

        return groupTransactionsByMonth(
            data.transactions,
            {
                startDate,
                endDate
            }
        );
    }, [
        data.transactions,
        startDate,
        endDate,
        loading,
        error
    ]);

    const summary = useMemo(() => {

        return calculateReportSummary(monthlyData);
    }, [monthlyData]);

    return {
        transactions: data.transactions,
        incomes: data.incomes,
        expenses: data.expenses,
        monthlyData,
        summary,
        loading,
        error,
        reload,
        isEmpty:
            !loading &&
            !error &&
            data.transactions.length === 0
    };
}