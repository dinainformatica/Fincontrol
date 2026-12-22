import {
    Wallet,
    TrendingUp,
    TrendingDown,
    Clock
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth';
import { usePeriod } from '../../hooks/usePeriod';
import { useTransactions } from '../../hooks/useTransactions';

import PeriodFilter from '../../components/PeriodFilter/PeriodFilter'
import Loading from '../../components/Loading/Loading';

import { calculateDashboardSummary} from '../../utils/dashboard'

import { formatCurrency } from '../../utils/currency';

import SummaryCard from '../../components/SummaryCard/SummaryCard'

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

                    <p>Resumo financeiro de 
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
            ) : (
               <div className="dashboard-cards">
                    <SummaryCard
                        title="Receitas"
                        value={dashboardSummary.totalIncome}
                        icon={TrendingUp}
                        variant='success'
                        valueVariant='success'
                        description={`Recebido: ${formatCurrency(dashboardSummary.received)}`}
                    />

                    <SummaryCard
                        title="Despesas"
                        value={dashboardSummary.totalExpense}
                        icon={TrendingDown}
                        variant='danger'
                        valueVariant='danger'
                        description={`Pago: ${formatCurrency(dashboardSummary.paid)}`}
                    />


                    <SummaryCard
                        title="Saldo previsto"
                        value={dashboardSummary.expectedBalance}
                        icon={Wallet}
                        variant='info'
                        valueVariant={
                            dashboardSummary.expectedBalance < 0
                                ? 'danger'
                                : 'primary'
                        }
                        description={`Saldo realizado: ${formatCurrency(
                            dashboardSummary.realizedBalance
                        )}`}
                    />

                    <SummaryCard
                        title="Despesas Pendentes"
                        value={dashboardSummary.payable}
                        icon={Clock}
                        variant='warning'
                        description={
                            dashboardSummary.overdueExpense > 0
                                 ? `Em atraso: ${formatCurrency(
                                    dashboardSummary.overdueExpense
                                 )}`
                                 : 'Nenhuma conta em atraso'
                        }
                    />
               </div>
            )}
           
        </section>
    )
}

export default Dashboard