
import { useMemo } from 'react';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import {
    ChartColumn,
    ChartNoAxesColumn
} from 'lucide-react';

import {
    getFinancialEvolutionData
} from '../../utils/reports';

import './ReportFinancialChart.css';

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
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 0
    }
);

function formatCurrency(value) {

    return currencyFormatter.format(value);

}

function FinancialTooltip({
    active,
    payload,
    label,
    mode
}) {

    if (!active || !payload?.length) {
        return null;
    }

    const data = payload[0].payload;

    const isExpected = mode === 'expected';

    return (

        <div className="financial-chart-tooltip">

            <strong className="financial-tooltip-title">
                {label}
            </strong>

            <div className="financial-tooltip-row">

                <span>
                    <i className="financial-legend-dot income" />

                    {isExpected
                        ? 'Receitas previstas'
                        : 'Receitas recebidas'}
                </span>

                <strong>
                    {formatCurrency(data.income)}
                </strong>

            </div>

            <div className="financial-tooltip-row">

                <span>
                    <i className="financial-legend-dot expense" />

                    {isExpected
                        ? 'Despesas previstas'
                        : 'Despesas pagas'}
                </span>

                <strong>
                    {formatCurrency(data.expense)}
                </strong>

            </div>

            <div className="financial-tooltip-balance">

                <span>Saldo do mês</span>

                <strong
                    className={
                        data.balance > 0
                            ? 'positive'
                            : data.balance < 0
                                ? 'negative'
                                : 'neutral'
                    }
                >
                    {formatCurrency(data.balance)}
                </strong>

            </div>

        </div>

    );
}

function ReportFinancialChart({
    monthlyData = [],
    mode = 'expected'
}) {

    const isExpected = mode === 'expected';

    const chartData = useMemo(() => {

        return getFinancialEvolutionData(
            monthlyData,
            mode
        );

    }, [monthlyData, mode]);

    const hasMovement = chartData.some(
        (month) =>
            month.income !== 0 ||
            month.expense !== 0
    );

    return (

        <section className="report-financial-chart">

            <div className="financial-chart-header">

                <div className="financial-chart-icon">
                    <ChartColumn size={22} />
                </div>

                <div>

                    <h2>Evolução financeira</h2>

                    <p>
                        Comparativo mensal de receitas
                        e despesas.
                    </p>

                </div>

                <span className="financial-chart-mode">

                    {isExpected
                        ? 'Previsto'
                        : 'Realizado'}

                </span>

            </div>

            {!hasMovement ? (

                <div className="financial-chart-empty">

                    <ChartNoAxesColumn size={42} />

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

                    <div className="financial-chart-content">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <BarChart
                                data={chartData}
                                barGap={6}
                                barCategoryGap="25%"
                                margin={{
                                    top: 16,
                                    right: 16,
                                    left: 8,
                                    bottom: 8
                                }}
                            >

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
                                    tick={{
                                        fontSize: 12,
                                        fill: '#64748b'
                                    }}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    width={95}
                                    tickCount={5}
                                    tickFormatter={(value) =>
                                        axisFormatter.format(value)
                                    }
                                    tick={{
                                        fontSize: 11,
                                        fill: '#64748b'
                                    }}
                                />

                                <Tooltip
                                    cursor={{
                                        fill: '#94a3b8',
                                        fillOpacity: 0.08
                                    }}
                                    content={
                                        <FinancialTooltip
                                            mode={mode}
                                        />
                                    }
                                />

                                <Bar
                                    dataKey="income"
                                    name="Receitas"
                                    fill="#10b981"
                                    radius={[5, 5, 0, 0]}
                                    maxBarSize={42}
                                    animationDuration={500}
                                />

                                <Bar
                                    dataKey="expense"
                                    name="Despesas"
                                    fill="#f87171"
                                    radius={[5, 5, 0, 0]}
                                    maxBarSize={42}
                                    animationDuration={500}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                    <div className="financial-chart-legend">

                        <span>

                            <i className="financial-legend-dot income" />

                            {isExpected
                                ? 'Receitas previstas'
                                : 'Receitas recebidas'}

                        </span>

                        <span>

                            <i className="financial-legend-dot expense" />

                            {isExpected
                                ? 'Despesas previstas'
                                : 'Despesas pagas'}

                        </span>

                    </div>

                </>

            )}

        </section>

    );
}

export default ReportFinancialChart;