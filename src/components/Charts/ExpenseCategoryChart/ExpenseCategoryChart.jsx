import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import { ChartPie } from 'lucide-react';

import { formatCurrency } from '../../../utils/currency';

import './ExpenseCategoryChart.css';

function ExpenseCategoryChart({ data, total }) {

    const hasData = data.length > 0;

    return (

        <article className="expense-category-chart">

            <div className="expense-category-header">

                <div className="expense-category-icon">
                    <ChartPie size={22} />
                </div>

                <div>
                    <h2>Despesas por categoria</h2>

                    <p>Distribuição dos gastos do período</p>
                </div>
            </div>

            {hasData ? (
                <>
                    <div className="expense-category-content">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <PieChart>

                                <Pie
                                    data={data}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="62%"
                                    outerRadius="88%"
                                    paddingAngle={
                                        data.length > 1 ? 2 : 0
                                    }
                                    stroke='none'
                                >
                                    {data.map((category) => (
                                        <Cell
                                            key={category.id}
                                            fill={category.color}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value) => formatCurrency(value)}
                                    contentStyle={{
                                        backgroundColor: 'var(--surface)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px'
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="expense-category-total">
                            <span>Total de despesas</span>

                            <strong>
                                {formatCurrency(total)}
                            </strong>

                            <small>
                                {data.length} {
                                    data.length === 1
                                        ? 'categoria'
                                        : 'categorias'
                                }
                            </small>
                        </div>
                    </div>

                    <div className="expense-category-ranking">
                        <h3>Ranking de despesas</h3>

                        {data.map((category) => (

                            <div
                                key={category.id}
                                className="expense-category-item"
                            >

                                <div className="expense-category-info">

                                    <div className="expense-category-name">

                                        <span 
                                            className='expense-category-dot'
                                            style={{
                                                backgroundColor: category.color
                                            }}
                                        />

                                        <span>
                                            {category.name}
                                        </span>
                                    </div>

                                    <div className="expense-category-values">

                                        <strong>
                                            {formatCurrency(category.value)}
                                        </strong>

                                        <span>
                                            {category.percentage.toLocaleString(
                                                'pt-BR',
                                                {
                                                    maximumFractionDigits: 1
                                                }
                                            )}%
                                        </span>
                                    </div>
                                </div>

                                <div className="expense-category-progress">
                                    <div 
                                        className="expense-category-progress-fill"
                                        style={{
                                            width: `${category.percentage}%`,
                                            backgroundColor: category.color
                                        }}
                                    >

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="expense-category-empty">

                    <ChartPie size={40} />

                    <strong>
                        Nenhuma despesa no período
                    </strong>

                    <p>
                        Cadastre despesas para visualizar sua distribuição por categoria
                    </p>
                </div>
            )}
        </article>
    )
}

export default ExpenseCategoryChart