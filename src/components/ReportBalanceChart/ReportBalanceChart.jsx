import { useMemo, useId } from 'react';

import {
    ComposedChart,
    Area,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer
} from 'recharts';

import {
    ChartNoAxesCombined,
    TrendingUp,
    TrendingDown,
    Minus
} from 'lucide-react';

import {
    getBalanceEvolutionData
} from '../../utils/reports';

import './ReportBalanceChart.css';

const currencyFormatter = new Intl.NumberFormat(
    'pt-BR',
    {
        style: 'currency',
        currency: 'BRL'
    }
);

const axisFormatter = new Intl.NumberFormat(
    'pt-BR',
    {
        notation: 'compact',
        maximumFractionDigits: 1
    }
);

function formatCurrency(value) {

    return currencyFormatter.format(value);

}

function getBalanceClass(value) {

    if (value > 0) {
        return 'positive';
    }

    if (value < 0) {
        return 'negative';
    }

    return 'neutral';

}

function BalanceDot({
    cx,
    cy,
    payload
}) {

    if (cx == null || cy == null || !payload) {
        return null;
    }

    return (

        <circle
            cx={cx}
            cy={cy}
            r={4}
            fill={
                payload.balance < 0
                    ? '#ef4444'
                    : '#3b82f6'
            }
            stroke="var(--surface, #ffffff)"
            strokeWidth={2}
        />

    );
}

function BalanceTooltip({
    active,
    payload,
    label
}) {

    if (!active || !payload?.length) {
        return null;
    }

    const data = payload[0].payload;

    return (

        <div className="balance-chart-tooltip">

            <strong className="balance-tooltip-title">
                {label}
            </strong>

            <div className="balance-tooltip-row">

                <span>Receitas</span>

                <strong className="positive">
                    {formatCurrency(data.income)}
                </strong>

            </div>

            <div className="balance-tooltip-row">

                <span>Despesas</span>

                <strong className="negative">
                    {formatCurrency(data.expense)}
                </strong>

            </div>

            <div className="balance-tooltip-divider" />

            <div className="balance-tooltip-row">

                <span>Saldo mensal</span>

                <strong
                    className={
                        getBalanceClass(data.balance)
                    }
                >
                    {formatCurrency(data.balance)}
                </strong>

            </div>

            <div className="balance-tooltip-row">

                <span>Saldo acumulado</span>

                <strong
                    className={
                        getBalanceClass(
                            data.accumulatedBalance
                        )
                    }
                >
                    {formatCurrency(
                        data.accumulatedBalance
                    )}
                </strong>

            </div>

        </div>

    );
}

function ReportBalanceChart({
    monthlyData = [],
    mode = 'expected'
}) {

    const gradientId = useId().replace(/:/g, '');

    const isExpected = mode === 'expected';

    const chartData = useMemo(() => {

        return getBalanceEvolutionData(
            monthlyData,
            mode
        );

    }, [monthlyData, mode]);

    const hasMovement = chartData.some(
        (month) =>
            month.income !== 0 ||
            month.expense !== 0
    );

    const finalBalance =
        chartData[chartData.length - 1]
            ?.accumulatedBalance ?? 0;

    const positiveMonths = chartData.filter(
        (month) => month.balance > 0
    ).length;

    const negativeMonths = chartData.filter(
        (month) => month.balance < 0
    ).length;

    const BalanceIcon = finalBalance > 0
        ? TrendingUp
        : finalBalance < 0
            ? TrendingDown
            : Minus;

    return (

        <section className="report-balance-chart">

            {/* Cabeçalho */}

            <div className="balance-chart-header">

                <div className="balance-chart-icon">

                    <ChartNoAxesCombined size={22} />

                </div>

                <div className="balance-chart-heading">

                    <h2>Evolução do saldo</h2>

                    <p>
                        Acompanhe seu resultado financeiro.
                    </p>

                </div>

                <span className="balance-chart-mode">

                    {isExpected
                        ? 'Previsto'
                        : 'Realizado'}

                </span>

            </div>

            {!hasMovement ? (

                <div className="balance-chart-empty">

                    <ChartNoAxesCombined size={42} />

                    <strong>
                        Nenhuma movimentação
                    </strong>

                    <p>
                        Não existem valores para exibir
                        nesta visualização.
                    </p>

                </div>

            ) : (

                <>

                    {/* Indicadores do gráfico */}

                    <div className="balance-chart-summary">

                        <div className="balance-summary-item">

                            <span>Saldo acumulado final</span>

                            <strong
                                className={
                                    getBalanceClass(finalBalance)
                                }
                            >

                                <BalanceIcon size={18} />

                                {formatCurrency(finalBalance)}

                            </strong>

                        </div>

                        <div className="balance-summary-item">

                            <span>Meses positivos</span>

                            <strong className="positive">

                                {positiveMonths}

                                <small>
                                    {' '}de {chartData.length}
                                </small>

                            </strong>

                        </div>

                        <div className="balance-summary-item">

                            <span>Meses negativos</span>

                            <strong className="negative">

                                {negativeMonths}

                                <small>
                                    {' '}de {chartData.length}
                                </small>

                            </strong>

                        </div>

                    </div>

                    {/* Gráfico */}

                    <div className="balance-chart-content">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <ComposedChart
                                data={chartData}
                                margin={{
                                    top: 16,
                                    right: 16,
                                    left: 0,
                                    bottom: 8
                                }}
                            >

                                <defs>

                                    <linearGradient
                                        id={gradientId}
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >

                                        <stop
                                            offset="0%"
                                            stopColor="#8b5cf6"
                                            stopOpacity={0.25}
                                        />

                                        <stop
                                            offset="100%"
                                            stopColor="#8b5cf6"
                                            stopOpacity={0.02}
                                        />

                                    </linearGradient>

                                </defs>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="var(--border, #e2e8f0)"
                                />

                                <XAxis
                                    dataKey="label"
                                    axisLine={false}
                                    tickLine={false}
                                    tickMargin={12}
                                    minTickGap={16}
                                    padding={{
                                        left: 12,
                                        right: 12
                                    }}
                                    tick={{
                                        fontSize: 11,
                                        fill: 'var(--text-secondary, #64748b)'
                                    }}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    width={65}
                                    tickCount={5}
                                    domain={[
                                        (min) => Math.min(min, 0),
                                        (max) => Math.max(max, 0)
                                    ]}
                                    tickFormatter={(value) =>
                                        `R$ ${axisFormatter.format(value)}`
                                    }
                                    tick={{
                                        fontSize: 11,
                                        fill: 'var(--text-secondary, #64748b)'
                                    }}
                                />

                                <ReferenceLine
                                    y={0}
                                    stroke="#94a3b8"
                                    strokeDasharray="5 5"
                                />

                                <Tooltip
                                    content={<BalanceTooltip />}
                                    cursor={{
                                        stroke: '#94a3b8',
                                        strokeDasharray: '4 4'
                                    }}
                                />

                                <Area
                                    type="linear"
                                    dataKey="accumulatedBalance"
                                    name="Saldo acumulado"
                                    stroke="#8b5cf6"
                                    strokeWidth={2.5}
                                    fill={`url(#${gradientId})`}
                                    baseValue={0}
                                    dot={{
                                        r: 3,
                                        fill: '#8b5cf6',
                                        strokeWidth: 0
                                    }}
                                    activeDot={{
                                        r: 5
                                    }}
                                    animationDuration={500}
                                />

                                <Line
                                    type="linear"
                                    dataKey="balance"
                                    name="Saldo mensal"
                                    stroke="#3b82f6"
                                    strokeWidth={2.5}
                                    dot={<BalanceDot />}
                                    activeDot={{
                                        r: 5
                                    }}
                                    animationDuration={500}
                                />

                            </ComposedChart>

                        </ResponsiveContainer>

                    </div>

                    {/* Legenda */}

                    <div className="balance-chart-legend">

                        <span>

                            <i className="balance-legend-line monthly" />

                            Saldo mensal

                        </span>

                        <span>

                            <i className="balance-legend-line accumulated" />

                            Saldo acumulado

                        </span>

                    </div>

                </>

            )}

        </section>

    );
}

export default ReportBalanceChart;