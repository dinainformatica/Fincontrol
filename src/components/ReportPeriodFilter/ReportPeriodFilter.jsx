
import { useState } from 'react';

import {
    CalendarDays,
    Filter,
    RotateCcw,
    AlertCircle,
    CalendarRange
} from 'lucide-react';

import {
    REPORT_PERIODS,
    DEFAULT_REPORT_PERIOD,
    getReportPeriod,
    validateReportPeriod
} from '../../utils/reports';

import {
    formatDate
} from '../../utils/dates';

import './ReportPeriodFilter.css';

function ReportPeriodFilter({
    period,
    onApply
}) {

    const [draft, setDraft] = useState(period);

    const error = validateReportPeriod(draft);

    const hasChanges =
        draft.startDate !== period.startDate ||
        draft.endDate !== period.endDate ||
        draft.preset !== period.preset;

    function handlePresetChange(preset) {

        if (preset === 'custom') {

            setDraft((previous) => ({
                ...previous,
                preset: 'custom'
            }));

            return;
        }

        setDraft(getReportPeriod(preset));
    }

    function handleDateChange(event) {

        const { name, value } = event.target;

        setDraft((previous) => ({
            ...previous,
            [name]: value,
            preset: 'custom'
        }));
    }

    function handleSubmit(event) {

        event.preventDefault();

        if (error) {
            return;
        }

        onApply({ ...draft });
    }

    function handleReset() {

        const defaultPeriod = getReportPeriod(
            DEFAULT_REPORT_PERIOD
        );

        setDraft(defaultPeriod);
        onApply(defaultPeriod);
    }

    return (
        <section className="report-period-filter">

            <div className="report-filter-header">

                <div className="report-filter-icon">
                    <CalendarDays size={22} />
                </div>

                <div>
                    <h2>Período de análise</h2>

                    <p>
                        Selecione o intervalo desejado.
                    </p>
                </div>

            </div>

            <form
                className="report-filter-form"
                onSubmit={handleSubmit}
            >

                {/* Períodos predefinidos */}

                <div
                    className="report-filter-presets"
                    role="group"
                    aria-label="Períodos predefinidos"
                >

                    {REPORT_PERIODS.map((item) => (

                        <button
                            key={item.value}
                            type="button"
                            aria-pressed={
                                draft.preset === item.value
                            }
                            className={
                                `report-preset-button ${
                                    draft.preset === item.value
                                        ? 'active'
                                        : ''
                                }`
                            }
                            onClick={() =>
                                handlePresetChange(item.value)
                            }
                        >
                            {item.label}
                        </button>

                    ))}

                </div>

                {/* Datas e ações */}

                <div className="report-filter-controls">

                    <div className="report-filter-field">

                        <label htmlFor="report-start-date">
                            Data inicial
                        </label>

                        <input
                            id="report-start-date"
                            type="date"
                            name="startDate"
                            value={draft.startDate}
                            onChange={handleDateChange}
                            required
                        />

                    </div>

                    <div className="report-filter-field">

                        <label htmlFor="report-end-date">
                            Data final
                        </label>

                        <input
                            id="report-end-date"
                            type="date"
                            name="endDate"
                            value={draft.endDate}
                            onChange={handleDateChange}
                            required
                        />

                    </div>

                    <div className="report-filter-actions">

                        <button
                            type="button"
                            className="report-reset-button"
                            onClick={handleReset}
                        >
                            <RotateCcw size={16} />
                            Restaurar
                        </button>

                        <button
                            type="submit"
                            className="report-apply-button"
                            disabled={Boolean(error) || !hasChanges}
                        >
                            <Filter size={16} />
                            Aplicar filtros
                        </button>

                    </div>

                </div>

                {/* Validação */}

                {error && (

                    <div
                        className="report-filter-error"
                        role="alert"
                    >
                        <AlertCircle size={16} />

                        <span>{error}</span>
                    </div>

                )}

            </form>

            {/* Período aplicado */}

            <div
                className="report-filter-applied"
                aria-live="polite"
            >

                <CalendarRange size={16} />

                <span>
                    Período aplicado:{' '}

                    <strong>
                        {formatDate(period.startDate)}
                        {' a '}
                        {formatDate(period.endDate)}
                    </strong>

                </span>

                {hasChanges && (
                    <small>
                        Alterações não aplicadas
                    </small>
                )}

            </div>

        </section>
    );
}

export default ReportPeriodFilter;
