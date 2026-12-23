
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

import { ChartColumn } from 'lucide-react';

import { formatCurrency } from '../../../utils/currency';

import './FinancialComparisonChart.css';

function FinancialComparisonChart({ data }) {

    const hasData = data.some(
        (item) => item.expected !== 0 ||
                  item.realized !== 0
    );

    return (
        <article className="financial-chart">

            <div className="financial-chart-header">

                <div className="financial-chart-icon">
                    <ChartColumn size={22} />
                </div>

                <div>
                    <h2>Comparativo financeiro</h2>

                    <p>
                        Valores previstos e realizados
                        no período
                    </p>
                </div>

            </div>

            {hasData ? (
                <div className="financial-chart-content">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >
                        <BarChart
                            data={data}
                            barGap={8}
                            barCategoryGap="25%"
                            margin={{
                                top: 10,
                                right: 10,
                                left: 10,
                                bottom: 10
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="var(--border)"
                            />

                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: 'var(--text-secondary)',
                                    fontSize: 12
                                }}
                            />

                            <YAxis
                                width={90}
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={formatCurrency}
                                tick={{
                                    fill: 'var(--text-secondary)',
                                    fontSize: 11
                                }}
                            />

                            <Tooltip
                                formatter={(value) =>
                                    formatCurrency(value)
                                }
                                cursor={{
                                    fill: 'rgba(148, 163, 184, 0.08)'
                                }}
                                contentStyle={{
                                    backgroundColor: 'var(--surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px'
                                }}
                            />

                            <Legend />

                            <Bar
                                dataKey="expected"
                                name="Previsto"
                                fill="#6ee7b7"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={60}
                            />

                            <Bar
                                dataKey="realized"
                                name="Realizado"
                                fill="#059669"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={60}
                            />

                        </BarChart>
                    </ResponsiveContainer>

                </div>
            ) : (
                <div className="financial-chart-empty">
                    <ChartColumn size={40} />

                    <strong>
                        Nenhum lançamento no período
                    </strong>

                    <p>
                        Cadastre receitas ou despesas
                        para visualizar o comparativo.
                    </p>
                </div>
            )}

        </article>
    );
}

export default FinancialComparisonChart;
