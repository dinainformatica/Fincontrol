import { useMemo, useState } from 'react';

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import {
    ChartPie,
    Layers,
    ReceiptText
} from 'lucide-react';

import {
    getExpenseCategoryData
} from '../../utils/reports';

import './ReportCategoryChart.css';

const currencyFormatter = new Intl.NumberFormat(
    'pt-BR',
    {
        style: 'currency',
        currency: 'BRL'
    }
);

const percentageFormatter = new Intl.NumberFormat(
    'pt-BR',
    {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }
);

function formatCurrency(value) {

    return currencyFormatter.format(value);

}

function formatPercentage(value) {

    return `${percentageFormatter.format(value)}%`;

}

/* Tooltip personalizado */

function CategoryTooltip({
    active,
    payload
}) {

    if (!active || !payload?.length) {
        return null;
    }

    const category = payload[0].payload;

    return (

        <div className="category-chart-tooltip">

            <div className="category-tooltip-heading">

                <span
                    className="category-color-dot"
                    style={{
                        backgroundColor: category.color
                    }}
                />

                <strong>{category.name}</strong>

            </div>

            <div className="category-tooltip-row">

                <span>Total</span>

                <strong>
                    {formatCurrency(category.value)}
                </strong>

            </div>

            <div className="category-tooltip-row">

                <span>Participação</span>

                <strong>
                    {formatPercentage(category.percentage)}
                </strong>

            </div>

            <div className="category-tooltip-row">

                <span>Lançamentos</span>

                <strong>
                    {category.transactionCount}
                </strong>

            </div>

        </div>

    );

}

/* Componente principal */

function ReportCategoryChart({
    transactions = [],
    mode = 'expected'
}) {

    const [selectedCategoryId, setSelectedCategoryId] =
        useState(null);

    const isExpected = mode === 'expected';

    const categoryData = useMemo(() => {

        return getExpenseCategoryData(
            transactions,
            mode
        );

    }, [transactions, mode]);

    const {
        categories,
        total,
        categoryCount,
        transactionCount
    } = categoryData;

    const selectedCategory = categories.find(
        (category) =>
            category.id === selectedCategoryId
    );

    function handleCategorySelect(categoryId) {

        setSelectedCategoryId((previous) =>

            previous === categoryId
                ? null
                : categoryId

        );

    }

    return (

        <section className="report-category-chart">

            {/* Cabeçalho */}

            <div className="category-chart-header">

                <div className="category-chart-icon">

                    <ChartPie size={22} />

                </div>

                <div className="category-chart-heading">

                    <h2>Despesas por categoria</h2>

                    <p>
                        Distribuição dos gastos do período.
                    </p>

                </div>

                <span className="category-chart-mode">

                    {isExpected
                        ? 'Previsto'
                        : 'Realizado'}

                </span>

            </div>

            {categories.length === 0 ? (

                <div className="category-chart-empty">

                    <ChartPie size={42} />

                    <strong>
                        Nenhuma despesa encontrada
                    </strong>

                    <p>
                        Não existem despesas para exibir
                        nesta visualização.
                    </p>

                </div>

            ) : (

                <>

                    {/* Indicadores */}

                    <div className="category-chart-summary">

                        <div className="category-summary-item">

                            <Layers size={18} />

                            <div>

                                <span>Categorias</span>

                                <strong>
                                    {categoryCount}
                                </strong>

                            </div>

                        </div>

                        <div className="category-summary-item">

                            <ReceiptText size={18} />

                            <div>

                                <span>Lançamentos</span>

                                <strong>
                                    {transactionCount}
                                </strong>

                            </div>

                        </div>

                    </div>

                    {/* Gráfico de rosca */}

                    <div className="category-chart-content">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <PieChart>

                                <Pie
                                    data={categories}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="68%"
                                    outerRadius="94%"
                                    paddingAngle={
                                        categories.length > 1
                                            ? 2
                                            : 0
                                    }
                                    stroke="none"
                                    animationDuration={500}
                                    onClick={(category) =>
                                        handleCategorySelect(
                                            category.payload.id
                                        )
                                    }
                                >

                                    {categories.map((category) => (

                                        <Cell
                                            key={category.id}
                                            fill={category.color}
                                            opacity={
                                                !selectedCategory ||
                                                selectedCategory.id === category.id
                                                    ? 1
                                                    : 0.25
                                            }
                                            cursor="pointer"
                                        />

                                    ))}

                                </Pie>

                                <Tooltip
                                    content={<CategoryTooltip />}
                                    wrapperStyle={{
                                        zIndex: 100,
                                        outline: 'none'
                                    }}
                                    allowEscapeViewBox={{
                                        x: false,
                                        y: false
                                    }}
                                />

                            </PieChart>

                        </ResponsiveContainer>

                        {/* Informações centrais */}

                        <div className="category-chart-center">

                            <span>

                                {selectedCategory
                                    ? selectedCategory.name
                                    : 'Total de despesas'}

                            </span>

                            <strong>

                                {formatCurrency(
                                    selectedCategory
                                        ? selectedCategory.value
                                        : total
                                )}

                            </strong>

                            <small>

                                {selectedCategory
                                    ? `${formatPercentage(
                                        selectedCategory.percentage
                                    )} do total`
                                    : `${categoryCount} categoria(s)`}

                            </small>

                        </div>

                    </div>

                    {/* Ranking */}

                    <div className="category-ranking">

                        <div className="category-ranking-header">

                            <h3>Ranking de despesas</h3>

                            {selectedCategory && (

                                <button
                                    type="button"
                                    className="category-clear-button"
                                    onClick={() =>
                                        setSelectedCategoryId(null)
                                    }
                                >

                                    Limpar seleção

                                </button>

                            )}

                        </div>

                        <div className="category-ranking-list">

                            {categories.map((category, index) => (

                                <button
                                    key={category.id}
                                    type="button"
                                    className={
                                        `category-ranking-item ${
                                            selectedCategory?.id === category.id
                                                ? 'is-selected'
                                                : ''
                                        }`
                                    }
                                    aria-pressed={
                                        selectedCategory?.id === category.id
                                    }
                                    onClick={() =>
                                        handleCategorySelect(category.id)
                                    }
                                >

                                    <div className="category-ranking-row">

                                        <span className="category-ranking-position">

                                            {String(index + 1).padStart(2, '0')}

                                        </span>

                                        <span
                                            className="category-color-dot"
                                            style={{
                                                backgroundColor: category.color
                                            }}
                                        />

                                        <div className="category-ranking-name">

                                            <strong>
                                                {category.name}
                                            </strong>

                                            <small>
                                                {category.transactionCount}
                                                {' '}lançamento(s)
                                            </small>

                                        </div>

                                        <div className="category-ranking-value">

                                            <strong>
                                                {formatCurrency(category.value)}
                                            </strong>

                                            <small>
                                                {formatPercentage(
                                                    category.percentage
                                                )}
                                            </small>

                                        </div>

                                    </div>

                                    <div className="category-progress-track">

                                        <div
                                            className="category-progress-bar"
                                            style={{
                                                width: `${category.percentage}%`,
                                                backgroundColor: category.color
                                            }}
                                        />

                                    </div>

                                </button>

                            ))}

                        </div>

                    </div>

                </>

            )}

        </section>

    );

}

export default ReportCategoryChart;