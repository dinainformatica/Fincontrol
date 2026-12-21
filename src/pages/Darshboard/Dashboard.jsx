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

import { formatCurrency } from '../../utils/currency';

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

    // 3. Cáuculos derivados (sem precisar de UseState)
    const balance = incomeSummary.total - expenseSummary.total;
    const realizedBalance = incomeSummary.completed - expenseSummary.completed;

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
                    {/* Card 1: Receitas */}
                    <article className="kpi-card">
                        <div className="kpi-card-header">
                            <span className="kpi-label">
                                Receitas
                            </span>

                            <div className="kpi-icon kpi-icon-success">
                                <TrendingUp size={20} />
                            </div>
                        </div>

                        <strong className="kpi-value kpi-value-success">
                            {formatCurrency(incomeSummary.total)}
                        </strong>

                        <span className="kpi-subtext">
                            Recebido: {formatCurrency(incomeSummary.completed)}
                        </span>
                    </article>

                    {/* Card 2: Despesas */}
                    <article className="kpi-card">
                        <div className="kpi-card-header">
                            <span className="kpi-label">
                                Despesas
                            </span>

                            <div className="kpi-icon kpi-icon-danger">
                                <TrendingDown size={20} />
                            </div>
                        </div>

                        <strong className="kpi-value kpi-value-danger">
                            {formatCurrency(expenseSummary.total)}
                        </strong>

                        <span className="kpi-subtext">
                            Pago: {formatCurrency(expenseSummary.completed)}
                        </span>
                    </article>

                    {/* Card 2: Saldo */}
                    <article className="kpi-card">
                        <div className="kpi-card-header">
                            <span className="kpi-label">
                                Saldo previsto
                            </span>

                            <div className="kpi-icon kpi-icon-info">
                                <Wallet size={20} />
                            </div>
                        </div>

                        <strong
                            className={`kpi-value ${balance < 0 ? 'kpi-value-danger' : 'kpi-value-primary'}`}
                        >
                            {formatCurrency(balance)}
                        </strong>

                        <span className="kpi-subtext">
                            Em conta (realizado): {formatCurrency(realizedBalance)}
                        </span>
                    </article>

                    {/* Card 2: Pendências */}
                    <article className="kpi-card">
                        <div className="kpi-card-header">
                            <span className="kpi-label">
                                Despesas Pendentes
                            </span>

                            <div className="kpi-icon kpi-icon-warning">
                                <Clock size={20} />
                            </div>
                        </div>

                        <strong className="kpi-value">
                            {formatCurrency(expenseSummary.pending)}
                        </strong>

                        <span className="kpi-subtext">
                            {expenseSummary.overdue > 0
                                ? `Em atraso: ${formatCurrency(expenseSummary.overdue)}`
                                : 'Nenhuma conta em atraso'
                            }

                        </span>
                    </article>


                </div>
            )}
           
        </section>
    )
}

export default Dashboard