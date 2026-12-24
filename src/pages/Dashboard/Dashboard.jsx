import {
    Wallet,
    TrendingUp,
    TrendingDown,
    Clock,
    ArrowDownLeft,
    ArrowUpRight,
    CircleDollarSign
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth';
import { usePeriod } from '../../hooks/usePeriod';
import { useTransactions } from '../../hooks/useTransactions';

import PeriodFilter from '../../components/PeriodFilter/PeriodFilter'
import Loading from '../../components/Loading/Loading';

import { 
    calculateDashboardSummary, 
    getFinancialComparisonData,
    getExpenseByCategoryDate 
} from '../../utils/dashboard'

import { formatCurrency } from '../../utils/currency';

import SummaryCard from '../../components/SummaryCard/SummaryCard'

import FinancialComparisonChart from '../../components/Charts/FinancialComparisonChart/FinancialComparisonChart'

import ExpenseCategoryChart from '../../components/Charts/ExpenseCategoryChart/ExpenseCategoryChart'

import UpcomingExpenses from '../../components/UpcomingExpenses/UpcomingExpenses'

import './Dashboard.css'

function Dashboard() {
    const { user } = useAuth();
    const { year, month, periodLabel } = usePeriod();

    // 1. Chamamos o mesmo hook para receitas e despesas do período selecionado
    const {
        summary: incomeSummary,
        loading: loadingIncome,
        error: incomeError
    } = useTransactions('income', year, month);

    const {
        transactions: expenseTransactions,
        summary: expenseSummary,
        loading: loadingExpense,
        error: expenseError
    } = useTransactions('expense', year, month);


    // 2. Combinar loading e error das duas requisições
    const loading = loadingIncome || loadingExpense;
    const error = incomeError || expenseError;

    // 3. Consolidar os indicadores financeiros
    const dashboardSummary = calculateDashboardSummary(
        incomeSummary,
        expenseSummary
    );

    const financialComparisonData = getFinancialComparisonData(dashboardSummary);

    const expenseCategoryData = getExpenseByCategoryDate(expenseTransactions);

    const cards = [
        {
            id: 'total-income',
            title: 'Receitas previstas',
            value: dashboardSummary.totalIncome,
            icon: TrendingUp,
            variant: 'success',
            valueVariant: 'success',
            description: 'Total de receitas do período'
        },

        {
            id: 'total-expense',
            title: 'Despesas previstas',
            value: dashboardSummary.totalExpense,
            icon: TrendingDown,
            variant: 'danger',
            valueVariant: 'danger',
            description: 'Total de despesas do período'
        },

        {
            id: 'received',
            title: 'Já recebido',
            value: dashboardSummary.received,
            icon: ArrowDownLeft,
            variant: 'success',
            valueVariant: 'success',
            description: 'Receitas confirmadas'
        },

        {
            id: 'paid',
            title: 'Já pago',
            value: dashboardSummary.paid,
            icon: ArrowUpRight,
            variant: 'danger',
            valueVariant: 'danger',
            description: 'Despesas quitadas'
        },

        {
            id: 'receivable',
            title: 'A receber',
            value: dashboardSummary.received,
            icon: Clock,
            variant: 'warning',
            valueVariant: 'primary',
            description: dashboardSummary.overdueIncome > 0
                ? `Em atraso: ${formatCurrency(
                    dashboardSummary.overdueIncome
                )}`
                : 'Nenhuma receita em atraso'
        },

        {
            id: 'payable',
            title: 'A pagar',
            value: dashboardSummary.payable,
            icon: Clock,
            variant: 'warning',
            valueVariant: 'primary',
            description: dashboardSummary.overdueExpense > 0
                ? `Em atraso ${formatCurrency(
                    dashboardSummary.overdueExpense
                )}`
                : 'Nenhuma despesa em atraso'
        },

        {
            id: 'expected-balance',
            title: 'Saldo previsto',
            value: dashboardSummary.expectedBalance,
            icon: Wallet,
            variant: 'info',
            valueVariant: dashboardSummary.expectedBalance < 0
                ? 'danger'
                : 'success',
            description: 'Receitas menos despesas previstas'
        },

        {
            id: 'realized-balance',
            title: 'Saldo realizado',
            value: dashboardSummary.realizedBalance,
            icon: CircleDollarSign,
            variant: 'info',
            valueVariant: dashboardSummary.realizedBalance < 0
                ? 'danger'
                : 'success',
            description: 'Recebimentos menos pagamentos'
        }
    ]

    // Saudação baseada na hora
    const hour = new Date().getHours();

    const greeting =
        hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

    const firstName = user?.user_metadata?.full_name?.trim().split(/\s+/)[0] || 'Usuário';

    return (

        <section className='dashboard'>
            {/* Cabeçalho + Filtro de período */}
            <div className="dashboard-header">
                <div className="dashboard-heading">
                    <h1>
                        {greeting}, {firstName}!
                    </h1>

                    <p>Resumo financeiro de{' '}
                        <strong>
                            {periodLabel}
                        </strong>.
                    </p>
                </div>

                <PeriodFilter />
            </div>

            {/* Estado de erro */}
            {error && (
                <div className="dashboard-error">
                    <p>
                        {error}
                    </p>
                </div>
            )}

            {/* Estado de carregamento ou conteúdo */}


            {loading ? (
                <Loading />
            ) : !error ? (
                <>
                    <div className="dashboard-cards">
                        {/* Cards */}
                        {cards.map((card) => (
                            <SummaryCard
                                key={card.id}
                                title={card.title}
                                value={card.value}
                                icon={card.icon}
                                variant={card.variant}
                                valueVariant={card.valueVariant}
                                description={card.description}
                            />
                        ))}

                    </div>

                    <div className="dashboard-charts">
                        {/*Gráficos */}
                       <div className="dashboard-charts-column">

                        <FinancialComparisonChart
                            data={financialComparisonData}
                        />

                        <UpcomingExpenses />
                       </div>

                       <div className="dashboard-charts-column">

                        <ExpenseCategoryChart
                            data={expenseCategoryData}
                            total={dashboardSummary.totalExpense}
                        />
                       </div>

                    </div>
                </>
            ) : null}


        </section>
    )
}

export default Dashboard