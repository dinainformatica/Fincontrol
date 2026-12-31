import { useMemo, useState, useEffect } from "react";

import { supabase } from "../../services/supabase";

import {
    getShoppingListsWithSummary,
    getShoppingListDetails
} from '../../services/shoppingService'

import {
    Plus,
    Search,
    ShoppingCart,
    ClipboardList,
    X,
    RefreshCcw,
    LoaderCircle,
    AlertCircle
} from "lucide-react";

import ShoppingSummary from '../../components/ShoppingSummary/ShoppingSummary';

import ShoppingListCard from '../../components/ShoppingListCard/ShoppingListCard';

import { useShoppingLists } from '../../hooks/useShoppingList'

import './Compras.css'

/* Filtros disponíveis */
const STATUS_FILTERS = [
    {
        value: 'all',
        label: 'Todas as listas'
    },

    {
        value: 'planned',
        label: 'Planejadas'
    },
    {
        value: 'in_progress',
        label: 'Em andamento'
    },
    {
        value: 'completed',
        label: 'Finalizadas'
    }
];

/* Normalização da pesquisa */
function normalizeText(value) {

    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

function Compras() {

    /* Estados dos filtros */
    const [search, setSearch] = useState('');

    const [statusFilter, setStatusFilter] = useState('all');

    /* Hook de listas de compras */
    const {
        lists,
        loading,
        refreshing,
        error,
        isEmpty,
        reload
    } = useShoppingLists();

    /* Pesquisa e filtros */
    const filteredList = useMemo(() => {

        const searchTerm = normalizeText(search);

        return lists.filter(list => {

            const matchesStatus =
                statusFilter === 'all' ||
                list.status === statusFilter;

            const matchesSearch =
                normalizeText(list.name)
                    .includes(searchTerm) ||
                normalizeText(list.description)
                    .includes(searchTerm);

            return matchesStatus && matchesSearch;
        });

    }, [lists, search, statusFilter]);

    /* Limpar filtros */
    function clearFilters() {

        setSearch('');
        setStatusFilter('all');
    }

    /* Ações temporárias */
    function handleNewList() {

        window.alert(
            'O cadastro de listas será implementado na Etapa 5.'
        )
    }

    function handleOpenList(list) {

        window.alert(
            `Abrir lista: ${list.name}`
        );
    }

    function handleEditList(list) {
        window.alert(
            `Editar lista: ${list.name}`
        )
    }

    function handleDeleteList(list) {
        window.alert(
            `Excluir lista: ${list.name}`
        )
    }

    function handleDuplicateList(list) {
        window.alert(
            `Duplicar lista: ${list.name}`
        );
    }

    return (
        <section className="shopping-page">

            {/* Cabeçalho */}
            <header className="shopping-page-header">

                <div className="shopping-page-heading">

                    <h1>Lista de compras</h1>

                    <p>
                        Planeje suas compras e controle seus gastos.
                    </p>
                </div>

                <div className="shopping-header-actions">

                    <button
                        type="button"
                        className="shopping-refresh-button"
                        onClick={reload}
                        disabled={loading || refreshing}
                    >

                        <RefreshCcw
                            size={17}
                            className={
                                refreshing
                                    ? 'shopping-spin'
                                    : ''
                            }
                        />

                        {refreshing
                            ? 'Atualizando...'
                            : 'Atualizar'
                        }

                    </button>

                    <button 
                        type="button"
                        className="shopping-primary-button"
                        onClick={handleNewList}    
                    >
                        <Plus size={19} />

                        Nova lista
                    </button>
                </div>
            </header>

            {/* Estado de carregamento */}
            {loading ? (

                <div role="status" className="shopping-state">
                    <LoaderCircle
                        size={36}
                        className="shopping-spin shopping-state-loader"
                    />

                    <h3>Carregando listas de compras</h3>

                    <p>Consultando suas listas e produtos.</p>
                </div>

            ) : error && lists.length === 0 ? (
                /* Estado de erro inicial */

                <div className="shopping-state shopping-state-error" role="alert">

                    <AlertCircle size={36} />

                    <h3>Não foi possível carregar as listas</h3>

                    <p>
                        {error}
                    </p>

                    <button 
                        type="button"
                        className="shopping-refresh-button"
                        onClick={reload}
                        disabled={refreshing}    
                    >

                        <RefreshCcw
                            size={16}
                            className={
                                refreshing
                                    ? 'shopping-spin'
                                    : ''   
                            }
                        />

                        Tentar novamente

                    </button>
                </div>
            ) : (

                <>

                {/* Erro durante atualização */}
                <div className="shopping-error-banner" role="alert">

                    <AlertCircle size={20} />

                    <div>

                        <strong>
                            Não foi possível atualizar os dados.
                        </strong>

                        <p>
                            {error}
                        </p>
                    </div>
                </div>
                
            )

            {/* Indicadores financeiros */}
            <ShoppingSummary lists={lists} />

            {/* Painel de Filtros */}
            <section className="shopping-filter-panel">

                <div className="shopping-filter-heading">

                    <div className="shopping-filter-icon">
                        <ClipboardList size={21} />
                    </div>

                    <div>

                        <h2>Minhas listas</h2>

                        <p>Gerencie suas listas de compras.</p>
                    </div>
                </div>

                <div className="shopping-filter-controls">

                    {/* Pesquisa */}
                    <div className="shopping-search">

                        <Search size={18} />

                        <input
                            type="search"
                            placeholder="Pesquisar lista..."
                            aria-label="Pesquisar lista de compras"
                            value={search}
                            onChange={event =>
                                setSearch(event.target.value)
                            }
                        />

                        {search && (

                            <button
                                type="button"
                                aria-label="Limpar pesquisa"
                                onClick={() => setSearch('')}
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>

                    {/* Filtro de Status */}
                    <select
                        className="shopping-status-select"
                        aria-label="Filtrar listas por status"
                        value={statusFilter}
                        onChange={event =>
                            setStatusFilter(event.target.value)
                        }
                    >

                        {STATUS_FILTERS.map(filter => (

                            <option
                                key={filter.value}
                                value={filter.value}
                            >
                                {filter.label}
                            </option>
                        ))}

                    </select>
                </div>
            </section>

            {/* Quantidade de resultados */}
            <div className="shopping-results">

                <span>

                    {filteredList.length}

                    {' '}

                    {filteredList.length === 1
                        ? 'lista encontrada'
                        : 'listas encontradas'
                    }
                </span>

                {(search || statusFilter !== 'all') && (
                    <button
                        type="button"
                        onClick={clearFilters}
                    >
                        Limpar filtros
                    </button>
                )}
            </div>

            {/* Listas de compras */}

            {filteredList.length > 0 ? (

                <div className="shopping-lists-grid">

                    {filteredList.map(list => (

                        <ShoppingListCard
                            key={list.id}
                            list={list}
                            onOpen={handleOpenList}
                            onEdit={handleEditList}
                            onDelete={handleDeleteList}
                            onDuplicate={handleDuplicateList}
                        />
                    ))}

                </div>
            ) : (
                <div className="shopping-empty-state">

                    <div className="shopping-empty-icon">

                        <ShoppingCart size={36} />
                    </div>

                    <h3>
                        {lists.length === 0
                            ? 'Nenhuma lista cadastrada'
                            : 'Nenhuma lista cadastradas'
                        }
                    </h3>

                    <p>
                        {lists.length === 0
                            ? 'Crie sua primeira lista de compras.'
                            : 'Tente pesquisar outro nome ou alterar os filtros.'
                        }
                    </p>

                    <button
                        type="button"
                        className="shopping-primary-button"
                        onClick={
                            lists.length === 0
                                ? handleNewList
                                : clearFilters
                        }
                    >

                        {lists.length === 0
                            ? 'Criar primeira lista'
                            : 'Limpar filtros'
                        }
                    </button>
                </div>
            )}

        </>
    )}
        </section>
    )
}

export default Compras