import {
    CalendarClock,
    CalendarCheck,
    ArrowRight,
    Clock,
    AlertCircle
} from 'lucide-react'

import { Link } from 'react-router'

import {
    useUpcomingExpenses
} from '../../hooks/useUpcomingExpenses'

import { getDueDateStatus } from '../../utils/dashboard';

import { formatCurrency } from '../../utils/currency';

import { formatDate } from '../../utils/dates';

import Loading from '../Loading/Loading';

import './UpcomingExpenses.css'



function UpcomingExpenses() {

    const {
        transactions,
        summary,
        today,
        loading,
        error,
        reload
    } = useUpcomingExpenses(7);

    const visibleTransactions = transactions.slice(0, 5);

    return (
       <article className="upcoming-expenses">

        <div className="upcoming-header">

            <div className="upcoming-icon">
                <CalendarClock size={22} />
            </div>

            <div>
                <h2>Próximos vencimentos</h2>

                <p>
                    Contas atrasadas e dos próximos 7 dias
                </p>
            </div>
        </div>

        {loading ? (
            <Loading />
        ) : error ? (
            <div className="upcoming-error">
                <AlertCircle size={28} />

                <p>
                    {error}
                </p>

                <button type='button' onClick={reload}>
                    Tentar novamente
                </button>
            </div>
        ) : transactions.length > 0 ? (
            <>
                <div className="upcoming-summary">
                    <div className="upcoming-summary-item">
                        <span>Em atraso</span>

                        <strong className="upcoming-danger">
                            {formatCurrency(
                                summary.overdueCents / 100
                            )}
                        </strong>

                        <small>
                            {summary.overdueCount} {
                                summary.overdueCount === 1
                                    ? 'despesa'
                                    : 'despesas'
                            }
                        </small>
                    </div>

                    <div className="upcoming-summary-item">
                        <span>A vencer</span>
                            <strong>
                                {formatCurrency(
                                    summary.upcomingCents / 100
                                )}
                            </strong>

                            <small>
                                {summary.upcomingCount} {
                                    summary.upcomingCount === 1
                                        ? 'despesa'
                                        : 'despesas'
                                }
                            </small>
                    </div>
                </div>

                <div className="upcoming-list">
                    {visibleTransactions.map(
                        (transaction) => {

                            const status = getDueDateStatus(
                                transaction.due_date,
                                today
                            );

                            return (
                                <div key={transaction.id} className="upcoming-item">
                                    
                                    <div 
                                        className="upcoming-item-icon"
                                        style={{
                                            color: transaction.category?.color || 'var(--primary'
                                        }}
                                    >
                                        <Clock size={19} />

                                    </div>

                                    <div className="upcoming-item-info">

                                        <strong>
                                            {transaction.description}
                                        </strong>

                                        <span>
                                            {transaction.category?.name || 'Sem categoria'}
                                        </span>

                                        <small className={`upcoming-status-${status.variant}`}>
                                            {status.label}
                                        </small>
                                    </div>

                                    <div className="upcoming-item-value">

                                        <strong>
                                            {formatCurrency(transaction.amount)}
                                        </strong>

                                        <small>
                                            {formatDate(transaction.due_date)}
                                        </small>
                                    </div>
                                </div>
                            )
                        }
                    )}
                </div>

                {transactions.length > 5 && (
                    <p className="upcoming-more">
                        Exibindo 5 de {transactions.length} despesas
                    </p>
                )}
            </>
        ) : (
            <div className="upcoming-empty">

                <CalendarCheck size={40} />

                <strong> Nenhuma conta a vencer</strong>

                <p>
                    Não há contas atrasadas ou com vencimentos nos próximos 7 dias.
                </p>

            </div>
        )}

        <Link
            to="/despesas"
            className='upcoming-link'
        >
            Ver todas as despesas

            <ArrowRight size={16} />

        </Link>
       </article>
    )
}

export default UpcomingExpenses