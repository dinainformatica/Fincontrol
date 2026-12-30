import { useMemo, useState, useEffect } from "react";

import { supabase } from "../../services/supabase";

import {
    getShoppingListsWithSummary,
    getShoppingListDetails
} from '../../services/shoppingService'

import {
    ShoppingCart,
    Plus,
    Search,
    ClipboardList,
    X
} from "lucide-react";

import ShoppingSummary from '../../components/ShoppingSummary/ShoppingSummary';

import ShoppingListCard from '../../components/ShoppingListCard/ShoppingListCard';

import './Compras.css'

const MOCK_LISTS = [
    {
        id: '1',
        name: 'Supermercado - Janeiro',
        description: 'Compras do mês',
        budget: 500,
        total: 162.86,
        status: 'planned',
        item_count: 6,
        purchased_count: 0,
        created_at: '2026-12-29T12:00:00Z'
    },
    {
        id: '2',
        name: 'Compras para casa',
        description: 'Produtos de limpeza',
        budget: 200,
        total: 125.90,
        status: 'in_progress',
        item_count: 8,
        purchased_count: 3,
        created_at: '2026-12-28T12:00:00Z'
    },
    {
        id: '3',
        name: 'Ceia de Ano Novo',
        description: 'Compras para a família',
        budget: 400,
        total: 362.80,
        status: 'completed',
        item_count: 12,
        purchased_count: 12,
        created_at: '2026-12-27T12:00:00Z'
    }
];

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

function normalizeText(value) {

    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

function Compras() {

    const [search, setSearch] = useState('');

    const [statusFilter, setStatusFilter] = useState('all');

    const lists = MOCK_LISTS;

    /* Pesquisa e filtros */
    const filteredList = useMemo(() => {
        const searchTerm = normalizeText(search);

        return lists.filter(list => {

            const matchesStatus = statusFilter === 'all' || list.status === statusFilter;

            const matchesSearch =
                normalizeText(list.name)
                    .includes(searchTerm) ||
                normalizeText(list.description)
                    .includes(searchTerm);

            return matchesStatus && matchesSearch;
        });
    }, [lists, search, statusFilter]);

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
        )
    }

   useEffect(() => {

    let active = true;

    async function testShoppingService() {

        try {

            const {
                data: { user },
                error: authError
            } = await supabase.auth.getUser();

            if (authError) {
                throw authError;
            }

            if (!user) {

                throw new Error(
                    'Usuário não autenticado.'
                );

            }

            const realLists =
                await getShoppingListsWithSummary(
                    user.id
                );

            if (!active) return;

            console.log(
                'Listas de compras:',
                realLists
            );

            console.table(realLists);

            const testList = realLists.find(
                list =>
                    list.name === 'Supermercado - Teste'
            );

            if (testList) {

                const details =
                    await getShoppingListDetails(
                        testList.id
                    );

                if (!active) return;

                console.log(
                    'Detalhes da lista:',
                    details
                );

                console.table(details.items);

            }

        } catch (error) {

            if (!active) return;

            console.error(
                'Erro no serviço de compras:',
                error
            );

        }

    }

    testShoppingService();

    return () => {

        active = false;

    };

}, []);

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

                <button
                    className="shopping-primary-button"
                    type="button"
                    onClick={handleNewList}
                >

                    <Plus size={19} />

                    Nova lista
                </button>
            </header>

            {/* Indicadores */}
            <ShoppingSummary lists={lists} />

            {/* Filtros */}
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

                    {/* Status */}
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
        </section>
    )
}

export default Compras