import { useState } from 'react';
import { Link } from 'react-router';

import {
    Plus,
    Wallet,
    CheckCircle2,
    Clock,
    Tag,
    CalendarDays,
    Pencil,
    Trash2,
    Check,
    Undo2,
    LoaderCircle,
    AlertCircle,
    ArrowLeftRight
} from 'lucide-react';

import Button from '../Button/Button';
import Modal from '../Modal/Modal';

import { Repeat } from 'lucide-react';

import TransactionForm from
    '../TransactionForm/TransactionForm';

import { useCategories } from '../../hooks/useCategories';

import PeriodFilter from '../PeriodFilter/PeriodFilter';

import TransactionFilters from '../TransactionFilter/TransactionFilter';

import { usePeriod } from '../../hooks/usePeriod';

import {
    filterTransactions,
    calculateTransactionSummary,
    sortTransactions
} from '../../utils/transactionUtils'

import {
    useTransactions
} from '../../hooks/useTransactions';

import {
    formatCurrency
} from '../../utils/currency';

import {
    formatDate,
    isOverdue
} from '../../utils/dates';

import {
    CATEGORY_ICONS
} from '../../constants/categories';

import './TransactionsPage.css';

const DEFAULT_FILTERS = {
    search: '',
    categoryId: 'all',
    status: 'all'
};

function TransactionsPage({ type }) {

    const isIncome = type === 'income';

    const pageTitle = isIncome
        ? 'Receitas'
        : 'Despesas';

    const singular = isIncome
        ? 'receita'
        : 'despesa';

    const completedLabel = isIncome
        ? 'Recebido'
        : 'Pago';

    const pendingLabel = isIncome
        ? 'A receber'
        : 'A pagar';


    const {
        year,
        month,
        periodLabel,
        resetPeriod
    } = usePeriod();

    // Carregar lançamentos

    const {

        transactions,
        loading,
        error,
        reload,
        addTransaction,
        editTransaction,
        removeTransaction,
        toggleTransactionStatus

    } = useTransactions(type, year, month);

    // Carregar categorias

    const {

        categories,
        loading: categoriesLoading,
        error: categoriesError,
        reload: reloadCategories

    } = useCategories();

    const availableCategories = categories.filter(

        (category) => category.type === type

    );

    // Estados da interface

    const [filters, setFilters] =
        useState({
            ...DEFAULT_FILTERS
        });

    const [modalOpen, setModalOpen] = useState(false);

    const [selectedTransaction, setSelectedTransaction] =
        useState(null);

    const [deleteTarget, setDeleteTarget] =
        useState(null);

    const [submitting, setSubmitting] =
        useState(false);

    const [processingId, setProcessingId] =
        useState(null);

    const [formError, setFormError] = useState('');
    const [actionError, setActionError] = useState('');
    const [feedback, setFeedback] = useState('');

    const busy = submitting || Boolean(processingId);

    // Filtrar e ordenar os lançamentos

    const filteredTransactions = sortTransactions(

        filterTransactions(
            transactions,
            filters
        )
    );

    const summary = calculateTransactionSummary(
        filteredTransactions
    );

    const completionPercentage = summary.total > 0 
        ? Math.min(
            (summary.completed / summary.total) * 100,
            100
        )
        : 0;

    const hasActiveFilters =
        filters.search !== '' ||
        filters.categoryId !== 'all' ||
        filters.status !== 'all';

    function handleFilterChange(name, value) {
        setFilters((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function clearFilters() {
        setFilters(...DEFAULT_FILTERS);   
    }

    function resetAllFilters() {
        clearFilters();

        resetPeriod();
    }



    // Abrir formulário de cadastro

    function handleNew() {

        setSelectedTransaction(null);
        setFormError('');
        setActionError('');
        setFeedback('');
        setModalOpen(true);

    }

    // Abrir formulário de edição

    function handleEdit(transaction) {

        setSelectedTransaction(transaction);
        setFormError('');
        setActionError('');
        setFeedback('');
        setModalOpen(true);

    }

    function closeModal() {

        if (submitting) {
            return;
        }

        setModalOpen(false);
        setSelectedTransaction(null);
        setFormError('');

    }

    // Salvar lançamento

    async function handleSave(
        transaction,
        recurrenceCount = 1
    ) {

        if (busy) {
            return;
        }

        setSubmitting(true);
        setFormError('');

        try {

            if (selectedTransaction) {

                await editTransaction(
                    selectedTransaction.id,
                    transaction
                );

                setFeedback('Lançamento atualizado com sucesso!');

            } else {

                await addTransaction(transaction, recurrenceCount);

                setFeedback(
                    recurrenceCount > 1
                        ? `${recurrenceCount} Lançamentos cadastrados com sucesso!`
                        : 'Lançamento cadastrado com sucesso!'
                );

            }

            setModalOpen(false);

            setSelectedTransaction(null);

        } catch (error) {

            if (error.code === '23503') {

                setFormError(
                    'A categoria selecionada não está mais disponível.'
                );

            } else {

                setFormError(
                    'Não foi possível salvar o lançamento.'
                );

            }

        } finally {

            setSubmitting(false);

        }

    }

    // Alterar situação

    async function handleToggleStatus(transaction) {

        if (busy) {
            return;
        }

        setProcessingId(transaction.id);
        setActionError('');
        setFeedback('');

        try {

            await toggleTransactionStatus(transaction);

            setFeedback(

                transaction.status === 'completed'

                    ? 'Lançamento marcado como pendente.'

                    : isIncome

                        ? 'Receita marcada como recebida!'

                        : 'Despesa marcada como paga!'

            );

        } catch {

            setActionError(
                'Não foi possível atualizar a situação.'
            );

        } finally {

            setProcessingId(null);

        }

    }

    // Excluir lançamento

    function handleDelete(transaction) {

        setDeleteTarget(transaction);
        setFormError('');
        setActionError('');
        setFeedback('');

    }

    function closeDeleteModal() {

        if (submitting) {
            return;
        }

        setDeleteTarget(null);
        setFormError('');

    }

    async function confirmDelete() {

        if (!deleteTarget || busy) {
            return;
        }

        setSubmitting(true);
        setFormError('');

        try {

            await removeTransaction(deleteTarget.id);

            setDeleteTarget(null);

            setFeedback(
                'Lançamento excluído com sucesso!'
            );

        } catch {

            setFormError(
                'Não foi possível excluir o lançamento.'
            );

        } finally {

            setSubmitting(false);

        }

    }

    // Cartões financeiros

    const summaryCards = [

        {
            label: 'Total previsto',
            value: summary.total,
            icon: Wallet,
            className: 'total'
        },

        {
            label: `Total ${completedLabel.toLowerCase()}`,
            value: summary.completed,
            icon: CheckCircle2,
            className: 'completed'
        },

        {
            label: pendingLabel,
            value: summary.pending,
            icon: Clock,
            className: 'pending'
        },

        {
            label: 'Total atrasado',
            value: summary.overdue,
            icon: AlertCircle,
            className: 'overdue'
        }

    ];

    return (
        <section className="transactions-page">

            {/* Cabeçalho */}

            <div className="transactions-heading">

                <div>

                    <h1>{pageTitle}</h1>

                    <p>

                        {isIncome

                            ? 'Gerencie seus recebimentos mensais.'

                            : 'Controle suas contas e pagamentos.'

                        }

                    </p>

                </div>

                <Button
                    onClick={handleNew}
                    disabled={
                        busy ||
                        loading ||
                        Boolean(error) ||
                        categoriesLoading ||
                        Boolean(categoriesError)
                    }
                >

                    <Plus size={19} />

                    Nova {singular}

                </Button>

            </div>

            {/* Período selecionado */}

           <PeriodFilter disabled={busy}/>

           <TransactionFilters
                type={type}
                categories={availableCategories}
                filters={filters}
                onChange={handleFilterChange}
                onReset={clearFilters}
                disabled={busy || categoriesLoading}
           />

           {hasActiveFilters && (
            <div className="transactions-filter-notice">

                <span>
                    Os indicadores consideram os filtros selecionados.
                </span>

                <button
                    type='button'
                    onClick={resetAllFilters}
                    disabled={busy}
                >
                    Restaurar todos os filtros
                </button>
            </div>
           )}

            {/* Indicadores */}

            <div className="transactions-summary">

                {summaryCards.map((card) => {

                    const Icon = card.icon;

                    return (

                        <div
                            className="transaction-summary-card"
                            key={card.label}
                        >

                            <div
                                className={`transaction-summary-icon ${card.className
                                    }`}
                            >
                                <Icon size={24} />
                            </div>

                            <div className="transaction-summary-info">

                                <span>{card.label}</span>

                                <strong className={card.className}>

                                    {loading || error
                                        ? '—'
                                        : formatCurrency(card.value)}

                                </strong>

                            </div>

                        </div>

                    );

                })}

            </div>

            {!loading && !error && summary.total > 0 && (
                <div className="financial-progress">

                    <div className="financial-progress-heading">
                        <h3>
                            {isIncome
                                ? 'Progresso dos recebimentos'
                                : 'Progresso dos pagamentos'
                            }
                        </h3>

                        <strong>
                            {completionPercentage.toFixed(1)}% 
                        </strong>
                    </div>

                    < div
                        className="financial-progress-track"
                        role='progressbar'
                        aria-label='Percentual realizado'
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={completionPercentage}
                    >

                        <div className="financial-progress-fill" style={{
                            width: `${completionPercentage} %`
                        }} />

                    </div>

                    <div className="financial-progress-values">
                        <div>
                            <span>
                                {completedLabel}
                            </span>

                            <strong>
                                {formatCurrency(summary.completed)}
                            </strong>
                        </div>

                        <div>

                            <span>
                                {pendingLabel}
                            </span>

                            <strong>
                                {formatCurrency(summary.pending)}
                            </strong>
                        </div>
                    </div>
                </div>
            )}

            {/* Mensagens */}

            {feedback && (

                <div
                    className="transactions-feedback"
                    role="status"
                >

                    <CheckCircle2 size={19} />

                    <span>{feedback}</span>

                    <button
                        type="button"
                        onClick={() => setFeedback('')}
                    >
                        Fechar
                    </button>

                </div>

            )}

            {actionError && (

                <div className="transaction-error" role="alert">
                    {actionError}
                </div>

            )}

            {categoriesError && (

                <div className="transaction-error" role="alert">

                    <p>{categoriesError}</p>

                    <Button
                        variant="secondary"
                        onClick={reloadCategories}
                    >
                        Tentar novamente
                    </Button>

                </div>

            )}

            {/* Aviso caso não existam categorias */}

            {!categoriesLoading &&
                !categoriesError &&
                availableCategories.length === 0 && (

                    <div className="transactions-warning">

                        <AlertCircle size={22} />

                        <div>

                            <strong>
                                Nenhuma categoria de {singular} cadastrada.
                            </strong>

                            <p>

                                Cadastre uma categoria antes de adicionar
                                seus lançamentos.

                            </p>

                            <Link to="/categorias">

                                Gerenciar categorias

                            </Link>

                        </div>

                    </div>

                )}

            {/* Painel de lançamentos */}

            <div className="transactions-panel">

                <div className="transactions-panel-heading">

                    <div>

                        <h2>Meus lançamentos</h2>

                        <p>
                           {loading 
                            ? 'Carregando...' 
                            : `${filteredTransactions.length} de ${transactions.length} lançamento(s)`
                           }
                        </p>

                    </div>

                    <span className="transactions-list-period">
                        {pendingLabel}
                    </span>

                </div>

                {/* Carregamento */}

                {loading && (

                    <div className="transactions-state" role="status">

                        <LoaderCircle
                            className="transaction-spinner"
                            size={32}
                        />

                        <p>Carregando lançamentos...</p>

                    </div>

                )}

                {/* Erro */}

                {!loading && error && (

                    <div className="transactions-state" role="alert">

                        <AlertCircle size={32} />

                        <p>{error}</p>

                        <Button onClick={reload}>
                            Tentar novamente
                        </Button>

                    </div>

                )}

                {/* Estado vazio */}

                {!loading &&
                    !error &&
                    filteredTransactions.length === 0 && (

                        <div className="transactions-state">

                            <div className="transactions-empty-icon">
                                <ArrowLeftRight size={32} />
                            </div>

                            <h3>Nenhum lançamento encontrado</h3>

                            <p>

                                {transactions.length === 0

                                    ? 'Você ainda não possui lançamentos neste mês.'

                                    : 'Tente alterar a pesquisa ou os filtros de selecionados.'

                                }

                            </p>

                            {transactions.length === 0 ? (

                                <Button
                                    onClick={handleNew}
                                    disabled={
                                        busy ||
                                        categoriesLoading ||
                                        Boolean(categoriesError)
                                    }
                                >

                                    <Plus size={18} />

                                    Nova {singular}

                                </Button>

                            ) : (

                                <Button
                                    variant="secondary"
                                    onClick={clearFilters}
                                >
                                    Limpar filtro
                                </Button>

                            )}

                        </div>

                    )}

                {/* Listagem */}

                {!loading &&
                    !error &&
                    filteredTransactions.length > 0 && (

                        <div className="transactions-list">

                            {filteredTransactions.map((transaction) => {

                                const Icon =
                                    CATEGORY_ICONS[
                                    transaction.category?.icon
                                    ] || Tag;

                                const categoryColor =
                                    transaction.category?.color || '#64748b';

                                const completed =
                                    transaction.status === 'completed';

                                const overdue = isOverdue(transaction);

                                const statusClass = completed

                                    ? 'completed'

                                    : overdue

                                        ? 'overdue'

                                        : 'pending';

                                const statusLabel = completed

                                    ? completedLabel

                                    : overdue

                                        ? 'Atrasado'

                                        : 'Pendente';

                                return (

                                    <article
                                        className="transaction-item"
                                        key={transaction.id}
                                    >

                                        <div className="transaction-item-info">

                                            <div
                                                className="transaction-item-icon"
                                                style={{
                                                    color: categoryColor,
                                                    backgroundColor:
                                                        `${categoryColor}19`
                                                }}
                                            >

                                                <Icon size={24} />

                                            </div>

                                            <div className="transaction-item-details">

                                                <h3>
                                                    {transaction.description}
                                                </h3>

                                                <span>
                                                    {transaction.category?.name}
                                                </span>

                                                {transaction.recurrence_id && (
                                                    <div className="transaction-recurrence-label">
                                                        <Repeat size={12} />

                                                        <span>
                                                            Mensal{' '}

                                                            {transaction.recurrence_number}/
                                                            {transaction.recurrence_total}
                                                        </span>
                                                    </div>
                                                )}

                                                <div className="transaction-item-date">

                                                    <CalendarDays size={13} />

                                                    {formatDate(transaction.due_date)}

                                                </div>

                                                {completed && (

                                                    <small>

                                                        {completedLabel} em{' '}

                                                        {formatDate(
                                                            transaction.payment_date
                                                        )}

                                                    </small>

                                                )}

                                            </div>

                                        </div>

                                        <div className="transaction-item-finance">

                                            <strong
                                                className={
                                                    isIncome
                                                        ? 'income-amount'
                                                        : 'expense-amount'
                                                }
                                            >

                                                {formatCurrency(transaction.amount)}

                                            </strong>

                                            <span
                                                className={`transaction-status ${statusClass
                                                    }`}
                                            >

                                                {statusLabel}

                                            </span>

                                        </div>

                                        <div className="transaction-item-actions">

                                            <button
                                                type="button"
                                                className="transaction-action toggle"
                                                title={
                                                    completed
                                                        ? 'Marcar como pendente'
                                                        : `Marcar como ${completedLabel.toLowerCase()}`
                                                }
                                                aria-label={
                                                    completed
                                                        ? 'Marcar como pendente'
                                                        : `Marcar como ${completedLabel.toLowerCase()}`
                                                }
                                                disabled={busy}
                                                onClick={() =>
                                                    handleToggleStatus(transaction)
                                                }
                                            >

                                                {processingId === transaction.id ? (

                                                    <LoaderCircle
                                                        size={18}
                                                        className="transaction-spinner"
                                                    />

                                                ) : completed ? (

                                                    <Undo2 size={18} />

                                                ) : (

                                                    <Check size={18} />

                                                )}

                                            </button>

                                            <button
                                                type="button"
                                                className="transaction-action edit"
                                                aria-label="Editar lançamento"
                                                title="Editar lançamento"
                                                disabled={
                                                    busy ||
                                                    categoriesLoading ||
                                                    Boolean(categoriesError)
                                                }
                                                onClick={() =>
                                                    handleEdit(transaction)
                                                }
                                            >

                                                <Pencil size={18} />

                                            </button>

                                            <button
                                                type="button"
                                                className="transaction-action delete"
                                                aria-label="Excluir lançamento"
                                                title="Excluir lançamento"
                                                disabled={busy}
                                                onClick={() =>
                                                    handleDelete(transaction)
                                                }
                                            >

                                                <Trash2 size={18} />

                                            </button>

                                        </div>

                                    </article>

                                );

                            })}

                        </div>

                    )}

            </div>

            {/* Modal de cadastro e edição */}

            <Modal
                isOpen={modalOpen}
                onClose={closeModal}
                busy={submitting}
                title={
                    selectedTransaction

                        ? `Editar ${singular}`

                        : `Nova ${singular}`
                }
            >

                {modalOpen && (

                    <TransactionForm
                        key={selectedTransaction?.id || 'new'}
                        type={type}
                        transaction={selectedTransaction}
                        categories={availableCategories}
                        onSubmit={handleSave}
                        onCancel={closeModal}
                        submitting={submitting}
                        error={formError}
                    />

                )}

            </Modal>

            {/* Modal de exclusão */}

            <Modal
                isOpen={Boolean(deleteTarget)}
                onClose={closeDeleteModal}
                busy={submitting}
                title={`Excluir ${singular}`}
                size="sm"
            >

                <div className="transaction-delete-content">

                    <div className="transaction-delete-icon">

                        <Trash2 size={28} />

                    </div>

                    <h3>Deseja excluir este lançamento?</h3>

                    <p>

                        O lançamento{' '}

                        <strong>
                            {deleteTarget?.description}
                        </strong>

                        {' '}será removido permanentemente.

                    </p>

                    {formError && (

                        <div className="transaction-error" role="alert">

                            {formError}

                        </div>

                    )}

                    <div className="transaction-form-actions">

                        <Button
                            variant="secondary"
                            onClick={closeDeleteModal}
                            disabled={submitting}
                        >

                            Cancelar

                        </Button>

                        <Button
                            variant="danger"
                            onClick={confirmDelete}
                            disabled={submitting}
                        >

                            {submitting ? (

                                <>

                                    <LoaderCircle
                                        size={18}
                                        className="transaction-spinner"
                                    />

                                    Excluindo...

                                </>

                            ) : (

                                <>

                                    <Trash2 size={18} />

                                    Excluir

                                </>

                            )}

                        </Button>

                    </div>

                </div>

            </Modal>

        </section>
    );
}

export default TransactionsPage;