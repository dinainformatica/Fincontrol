import { useState } from "react";

import { PeriodContext } from './PeriodContext'

import {
    getCurrentPeriod,
    shiftMonth,
    getMonthRange,
    formatMonthYear
} from '../utils/dates'

import {
    MIN_YEAR,
    MAX_YEAR
} from '../constants/months'

function PeriodProvider({ children }) {

    const [period, setPeriod] = useState(getCurrentPeriod);

    const { month, year } = period;

    function changeMonth(value) {

        const nextMonth = Number(value);

        if (
            !Number.isInteger(nextMonth) ||
            nextMonth < 1 ||
            nextMonth > 12
        ) {
            return;
        }

        setPeriod((previous) => ({
            ...previous,

            month: nextMonth
        }));
    }

    function changeYear(value) {

        const nextYear = Number(value);

        if (
            !Number.isInteger(nextYear) ||
            nextYear < MIN_YEAR ||
            nextYear > MAX_YEAR
        ) {
            return;
        }

        setPeriod((previous) => ({
            ...previous,

            year: nextYear
        }));
    }

    function changePeriod(amount) {

        setPeriod((previous) => {

            const next = shiftMonth(
                previous.year,
                previous.month,
                amount
            )

            if (
                next.year < MIN_YEAR ||
                next.year > MAX_YEAR
            ) {
                return previous
            }

            return next;
        });
    }

    function previousMonth() {

        changePeriod(-1);
    }

    function nextMonth() {
        changePeriod(1)
    }

    function resetPeriod() {
        setPeriod(getCurrentPeriod());
    }

    const currentPeriod = getCurrentPeriod();

    const isCurrentPeriod = month === currentPeriod.month &&
        year === currentPeriod.year;

    const dateRange = getMonthRange(year, month);

    const periodLabel = formatMonthYear(
        year,
        month
    );

    return (

        <PeriodContext.Provider

        value={{
            month,
            year,

            dateRange,
            periodLabel,
            isCurrentPeriod,

            changeMonth,
            changeYear,

            previousMonth,
            nextMonth,
            resetPeriod
        }}
        >
            {children}
        </PeriodContext.Provider>
    )
}

export default PeriodProvider