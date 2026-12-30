import {
    ShoppingCart,
    CalendarDays,
    ArrowRight,
    Pencil,
    Trash2,
    Copy
} from 'lucide-react';

import './ShoppingListCard.css';

const STATUS_CONFIG = {
    planned: {
        label: 'Planejada',
        className: 'planned'
    },

    in_progress: {
        label: 'Em andamento',
        className: 'in_progress'
    },

    completed: {
        label: 'Finalizada',
        className: 'completed'
    }
}

function formatCurrency(value) {

    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(Number(value || 0));
}

function formatDate(value) {

    if (!value)
        return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime()))
        return '-';

    return date.toLocaleDateString('pt-BR');
}

function ShoppingListCard({
    list,
    onOpen,
    onEdit,
    onDelete,
    onDuplicate
}) {

    const status =
        STATUS_CONFIG[list.status] ||
        STATUS_CONFIG.planned;

    const totalProducts = Number(list.item_count || 0);

    const purchasedProducts = Number(
        list.purchased_count || 0
    );

    const progress = totalProducts > 0
        ? Math.min(100, purchasedProducts / totalProducts * 100)
        : 0;

    const hasBudget =
        list.budget !== null &&
        list.budget !== undefined;

    const overBudget =
        hasBudget &&
        Number(list.total || 0) > Number(list.budget);

    return (
        <article className="shopping-list-card">

            {/* Cabeçalho */}
            <div className="shopping-card-header">

                <div className="shopping-card-icon">
                    <ShoppingCart size={23} />
                </div>

                <div className="shopping-card-heading">

                    <h3>
                        {list.name}
                    </h3>

                    <p>
                        {list.description || 'Sem descrição'}
                    </p>
                </div>
            </div>

            {/* Status */}
            <div className="shopping-card-status-row">

                <span className={`shopping-card-status ${status.className}`}>

                    {status.label}

                </span>

                <div className="shopping-card-actions">

                    <button
                        type='button'
                        title='Duplicar lista'
                        aria-label='Duplicar lista'
                        onClick={() => onDuplicate?.(list)}
                        disabled={!onDuplicate}
                    >
                        <Copy size={16} />
                    </button>

                    <button
                        type='button'
                        title='Editar lista'
                        aria-label='Editar lista'
                        onClick={() => onEdit?.(list)}
                        disabled={!onEdit}
                    >
                        <Pencil size={16} />
                    </button>

                    <button
                        type='button'
                        className='shopping-delete-button'
                        title='Excluir lista'
                        aria-label='Excluir lista'
                        onClick={() => onDelete?.(list)}
                        disabled={!onDelete}
                    >

                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            {/* Valores financeiros */}
            <div className="shopping-card-values">

                <div className="shopping-card-value">

                    <span>Total estimado</span>

                    <strong
                        className={
                            overBudget
                                ? 'shopping-value-danger'
                                : 'shopping-value-positive'
                        }
                    >

                        {formatCurrency(list.total)}
                    </strong>
                </div>

                <div className="shopping-card-value">

                    <span>Orçamento</span>

                    <strong>
                        {hasBudget
                            ? formatCurrency(list.budget)
                            : 'Não definido'
                        }
                    </strong>
                </div>
            </div>

            {overBudget && (

                <p className="shopping-budget-warning">
                    Orçamento ultrapassado
                </p>
            )}

            {/* Progresso */}
            <div className="shopping-card-progress">

                <div className="shopping-progress-header">

                    <span>Produtos comprados</span>

                    <strong>
                        {purchasedProducts} de {totalProducts}
                    </strong>
                </div>

                <div 
                    className="shopping-progress-track"
                    role='progressbar'
                    aria-label='progresso da compra'
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress)}
                >

                    <div 
                        className="shopping-progress-bar"
                        style={{
                            width: `${progress}`
                        }}
                    >

                    </div>
                </div>

                {/* Informações adicionais */}
                <div className="shopping-card-footer">

                    <span>
                        <CalendarDays size={15} />

                        {formatDate(list.created_at)}
                    </span>

                    <span>
                        {totalProducts} produto(s)
                    </span>
                </div>

                {/* Abrir lista */}
                <button
                    type='button'
                    className='shopping-card-open'
                    onClick={() => onOpen?.(list)}
                    disabled={!onOpen}
                >
                    Abrir lista

                    <ArrowRight size={17} />
                </button>
            </div>
        </article>
    )
}

export default ShoppingListCard