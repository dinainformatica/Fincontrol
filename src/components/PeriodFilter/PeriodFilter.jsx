import { useState, useId } from 'react';

import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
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

    const [isExpanded, setIsExpanded] = useState(false);
    const fieldsId = useId();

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

    function toggleExpanded() {
        setIsExpanded((previous) => !previous);
    }

    function handleReset() {
        resetPeriod();
        setIsExpanded(false);
    }

    return (

        <section
            className="period-filter"
            aria-label='Filtro de período'
        >

            <div className="period-filter-toolbar">

                <div className="period-filter-title">
                    <CalendarDays size={20} />
                    <span>Período</span>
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
                        <ChevronLeft size={18} />
                    </button>

                    <button
                        type='button'
                        className='period-navigation-label'
                        onClick={toggleExpanded}
                        disabled={disabled}
                        aria-expanded={isExpanded}
                        aria-controls={
                            isExpanded ? fieldsId : undefined
                        }
                    >
                        <span aria-live='polite'>
                            {periodLabel}
                        </span>

                        <ChevronDown size={16}  className={
                            isExpanded
                                ?  'period-chevron-is-expanded'
                                : 'period-chevron'
                        }/>

                    </button>

                    <button
                        type='button'
                        className='period-navigation-button'
                        onClick={nextMonth}
                        disabled={disabled || isLastPeriod}
                        aria-label='Próximo mês'
                        title='próximo mês'
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>

                <Button
                    variant='secondary'
                    onClick={handleReset}
                    disabled={disabled || isCurrentPeriod}
                >
                    <CalendarCheck size={16} />
                    Mês atual
                </Button>
            </div>

            {isExpanded && (
                <div id={fieldsId} className="period-filter-expanded">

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

                    <div className="period-filter-actions">

                        <Button
                            variant='secondary'
                            onClick={() => setIsExpanded(false)}
                        >
                            Concluir
                        </Button>
                    </div>
                </div>
            )}

            
        </section>
    )
}

export default PeriodFilter