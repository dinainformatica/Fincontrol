import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    CalendarCheck
} from 'lucide-react'

import Select from '../Select/Select'
import Button from '../Button/Button'

import { usePeriod } from '../../hooks/usePeriod';

import {
    MONTHS,
    YEARS,
    MIN_YEAR,
    MAX_YEAR
} from '../../constants/months';

import './PeriodFilter.css';

function PeriodFilter({ disabled = false }) {

    const {

        month,
        year,
        periodLabel,
        isCurrentPeriod,

        changeMonth,
        changeYear,

        previousMonth,
        nextMonth,
        resetPeriod

    } = usePeriod();

    const isFirstPeriod = year === MIN_YEAR && month === 1;

    const isLastPeriod = year === MAX_YEAR && month === 12;

    return (

        <section className="period-filter">

            <div className="period-filter-header">

                <div className="period-filter-title">

                    <div className="period-filter-icon">

                        <CalendarDays size={22} />
                    </div>

                    <div>

                        <h2>Período de referência</h2>

                        <p>Selecione o mês e o ano desejados.</p>
                    </div>

                </div>

                <Button
                    variant='secondary'
                    onClick={resetPeriod}
                    disabled={disabled || isCurrentPeriod}
                >
                    <CalendarCheck size={17} />

                    Mês atual
                </Button>
            </div>

            <div className="period-navigation">

                <button
                    type='button'
                    className='period-navigation-button'
                    onClick={previousMonth}
                    disabled={disabled || isFirstPeriod}
                    aria-label='Mês anterior'
                    title='Mês anterior'
                >
                    <ChevronLeft size={22} />
                </button>

                <div
                    className="period-navigation-label"
                    aria-live='polite'
                >
                    
                    <strong>
                        {periodLabel}
                    </strong>

                   {isCurrentPeriod && (
                     <span>Mês atual</span>
                   )}
                </div>

                <button
                    type='button'
                    className='period-navigation-button'
                    onClick={nextMonth}
                    disabled={disabled || isLastPeriod}
                    aria-label='Próximo mês'
                    title='Próximo mês'
                >

                    <ChevronRight size={22} />
                </button>
            </div>

            <div className="period-filter-fields">

                <Select
                    label="Mês"
                    options={MONTHS}
                    value={month}
                    onChange={(event) => 
                        changeMonth(event.target.value)
                    }
                    disabled={disabled}
                />

                <Select
                    label="Ano"
                    options={YEARS}
                    value={year}
                    onChange={(event) => 
                        changeYear(event.target.value)
                    }
                    disabled={disabled}
                />
            </div>
        </section>
    )
}

export default PeriodFilter