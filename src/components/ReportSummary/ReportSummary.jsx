import { 
    TrendingUp,
    TrendingDown,
    Wallet,
    PiggyBank
} from "lucide-react";

import './ReportSummary.css';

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
        minimumFractionDigits: 2,
        maximumFractionDigits: 20
    }
);

function formatCurrency(value) {
    return currencyFormatter.format(value);
}

function formatPercentage(value) {
    if(value === null) {
        return '-';
    }

    return `${percentageFormatter.format(value)}%`;

}

function getValueClass(value) {
    if(value === null || value === 0) {
        return 'neutral';
    }

    return value > 0
        ? 'positive'
        : 'negative';
}

function ReportSummary({
    summary,
    mode,
    onModeChange
}) {

    const isExpected = mode === 'expected';

    const income = isExpected
        ? summary.totalIncome
        : summary.received;

    const expense = isExpected
        ? summary.totalExpense 
        : summary.paid;

        const balance = isExpected
            ? summary.expectedBalance
            : summary.realizedBalance;
        
        const savingsRate = isExpected
            ? summary.expectedSavingsRate 
            : summary.realizedSavingsRate;
            
        const indicators = [
            {
                id: 'income',
                title: 'Total de receitas',
                value: formatCurrency(income),
                description: isExpected
                    ? `Recebido: ${formatCurrency(summary.received)}`
                    : `Previsto: ${formatCurrency(summary.totalIncome)}`,

                    icon: TrendingUp,
                    variant: 'income',
                    valueClass: 'positive'
            },

            {
                id: 'expense',
                title: 'Total de despesas',
                value: formatCurrency(expense),
                description: isExpected
                    ? `Pago: ${formatCurrency(summary.paid)}`
                    : `Previsto: ${formatCurrency(summary.totalExpense)}`,
                icon: TrendingDown,
                variant: 'expense',
                valueClass: 'negative' 
            },

              {
            id: 'balance',

            title: 'Saldo do período',

            value: formatCurrency(balance),

            description: isExpected
                ? `Realizado: ${formatCurrency(summary.realizedBalance)}`
                : `Previsto: ${formatCurrency(summary.expectedBalance)}`,

            icon: Wallet,

            variant: 'balance',

            valueClass: getValueClass(balance)
        },

        {
            id: 'savings',

            title: 'Taxa de economia',

            value: formatPercentage(savingsRate),

            description: savingsRate === null
                ? 'Sem receitas para calcular'
                : isExpected
                    ? 'Percentual previsto de economia'
                    : 'Percentual realizado de economia',

            icon: PiggyBank,

            variant: 'savings',

            valueClass: getValueClass(savingsRate)
        }
        ]

    return (
        <section className="report-summary">
            
            <div className="report-summary-header">

                <div className="report-summary-heading">

                    <h2>Resumo financeiro</h2>

                    <p>Indicadores consolidados do período.</p>
                </div>

                <div 
                    className="report-summary-mode"
                    role="group"
                    aria-label="Tipo de análise financeira"
                >

                    <button
                        type="button"
                        aria-pressed={isExpected}
                        className={
                            isExpected ? 'active' : ''
                        }
                        onClick={() => onModeChange('expected')}
                    >
                        Previsto
                    </button>

                    <button
                        type="button"
                        aria-pressed={!isExpected}
                        className={
                            !isExpected ? 'active' : ''
                        }
                        onClick={() => onModeChange('realized')}
                    >
                        Realizado
                    </button>

                </div>
            </div>

            <div className="report-summary-grid">

                {indicators.map((indicator) => {
                    const Icon = indicator.icon;

                    return  (

                        <article key={indicator.id} className="report-indicator">

                            <div className="report-indicator-header">
                                <span>
                                    {indicator.title}
                                </span>

                                <div
                                    className={
                                        `report-indicator-icon ${indicator.variant}`
                                    }
                                >
                                    <Icon size={20} />
                                </div>
                            </div>

                            <strong
                                className={
                                    `report-indicator-value ${indicator.valueClass}`
                                }
                            >
                                {indicator.value}
                            </strong>

                            <small>
                                {indicator.description}
                            </small>
                

                        </article>
                    )
                })}
            </div>
        </section>
    )
}

export default ReportSummary