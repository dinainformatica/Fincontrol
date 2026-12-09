import { use, useState } from "react"
import { Link } from "react-router"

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
} from "lucide-react"

import Button from '../Button/Button';
import Modal from '../Modal/Modal'
import Select from '../Select/Select'

import TransactionForm from '../TransactionForm/TransactionForm'

import { useCategories } from '../../hooks/useCategories'

import { useTransactions } from '../../hooks/useTransactions';

import {
    formatCurrency
} from '../../utils/currency';

import { formatDate, isOverdue } from "../../utils/dates";

import { CATEGORY_ICONS } from '../../constants/categories'

import './TransactionsPage.css'


function TransactionPage({ type }) {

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

    const [year] = useState(
        () => new Date().getFullYear()
    );

    const [month] = useState(
        () => new Date().getMonth() + 1
    );

    const currentMonth = new Date(
        year,
        month - 1,
        1
    ).toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric'
    });

    // Carregar lançamentos
    const {
        transactions,
        summary,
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
    const [statusFilter, setStatusFilter] = useState('all');

    const [modalOpen, setModalOpen] = useState(false);
    const [seletedTransaction, setSelectedTransaction] = useState(null);
    const [deleteTarget, setDeletTarget] = useState(null);

    const [submitting, setSubmitting] = useState(false);
    const [processingId, setProcessingId] = useState(null);

    const [formError, setFormError] = useState('');
    const [actionError, setActionError] = useState('')
    const [feedback, setFeedback] = useState('');

    const busy = submitting || Boolean(processingId);

    // Filtrar por situação
    const filteredTransactions = transactions.filter(
        (transaction) => {
            if (statusFilter === 'overdue') {
                return isOverdue(transaction);
            }

            return (
                statusFilter === 'all' || transaction.status === statusFilter
            );
        }
    );


    // Abrir formulário de cadastro
    function handleNew() {
        setSelectedTransaction(null)
        setFormError('')
        setActionError('')
        setFeedback('')
        setModalOpen(true)
    }

    // Abrir formulário de edição
    function handleEdit(transaction) {
        setFormError('')
        setActionError('')
        setFeedback('')
        setModalOpen(true)
    }

    function closeModal() {
        if (submitting) {
            return
        }

        setModalOpen(false)
        setSelectedTransaction(null)
        setFormError('')
    }

    // Salvar lançamento
    async function handleSave(transaction) {
        if (busy) {
            return;
        }

        setSubmitting(true);
        setFormError('');

        try {
            if (seletedTransaction) {
                await editTransaction(
                    seletedTransaction.id,
                    transaction
                );

                setFeedback('Lançamento atualizado com sucesso!');
            } else {
                await addTransaction(transaction);

                setFeedback('Lançamento cadastro com sucesso!');
            }

            setModalOpen(false)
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
            setSubmitting(false)
        }
    }


    // Alterar situação 
    async function handleToggleStatus(transaction) {
        if (busy) {
            return
        }

        setProcessingId(transaction.id);
        setActionError('');
        setFeedback();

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
        setDeletTarget(transaction);
        setFormError('');
        setActionError('')
        setFeedback('')
    }

    function closeDeleteModal() {
        if (submitting) {
            return;
        }

        setDeletTarget(null);
        setFormError('')
    }

    async function confirmDelete() {
        if (!deleteTarget || busy) {
            return;
        }

        setSubmitting(true)
        setFormError('');

        try {
            await removeTransaction(deleteTarget.id);

            setDeletTarget(null);

            setFeedback(
                'Lançamento excluido com sucesso!'
            );
        } catch {
            setFormError(
                'Não foi possível excluir o lançamento.'
            );
        } finally {
            setSubmitting(false)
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
            label: `Total ${completedLabel.toLocaleLowerCase()}`,
            value: summary.completed,
            icon: CheckCircle2,
            className: 'completed'
        },

        {
            label: pendingLabel,
            value: summary.pending,
            icon: Clock,
            className: 'pending'
        }
    ];


    return (
        <section className="transactions-page">
            {/* Cabeçalho */}
            <div className="transactions-heading">
                <div>
                    <h1>
                        {pageTitle}
                    </h1>
                </div>
            </div>
        </section>
    )
}

export default TransactionPage