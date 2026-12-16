import {
    Search,
    SlidersHorizontal,
    RotateCcw
} from 'lucide-react'

import Input from '../Input/Input';
import Select from '../Select/Select'
import Button from '../Button/Button'

import './TransactionFilter.css'

function TransactionFilters({
    type,
    categories,
    filters,
    onChange,
    onReset,
    disabled = false
}) {

    const isIncome = type === 'income';

    const categoryOptions = [

        {
            value: 'all',
            label: 'Todas as categorias'
        },

        ...categories.map((category) => ({
            value: category.id,
            label: category.name
        }))
    ];

    const statusOptions = [

        {
            value: 'all',
            label: 'Todas as situações'
        },

        {
            value: 'completed',
            label: isIncome ? 'Recebidos' : 'Pagos'
        },

        {
            value: 'pending',
            label: 'Pendentes'
        },

        {
            value: 'overdue',
            label: 'Atrasados'
        }
    ];

    const hasActiceFilters = 
        filters.Search !== '' ||
        filters.categoryId !== 'all' ||
        filters.status !== 'all';

    
    function handleChange(event) {

        const { name, value } = event.target;

        onChange(name, value);
    }

    return (
        <section className="transaction-filters">

            <div className="transaction-filters-heading">

                <div className="transaction-filters-title">

                    <SlidersHorizontal size={20} />

                    <h2>Filtros de lançamentos</h2>
                </div>

                <Button
                    variant='secondary'
                    onClick={onReset}
                    disabled={disabled || !hasActiceFilters}
                >
                    <RotateCcw size={16} />

                    limpar filtros
                </Button>
            </div>

            <div className="transaction-filters-grid">

                <Input 
                    label="Pesquisar"
                    name="search"
                    icon={Search}
                    placeholder="Pesquisar descrição..."
                    value={filters.search}
                    onChange={handleChange}
                    disabled={disabled}
                />

                <Select
                    label="Categoria"
                    name="categoryId"
                    options={categoryOptions}
                    value={filters.categoryId}
                    onChange={handleChange}
                    disabled={disabled}
                />

                <Select
                    label="Situação"
                    name="status"
                    options={statusOptions}
                    value={filters.statuus}
                    onChange={handleChange}
                    disabled={disabled}
                />
            </div>
        </section>
    )
}

export default TransactionFilters;