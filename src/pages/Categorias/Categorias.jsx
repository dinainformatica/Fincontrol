import { useState } from "react";

import {
  Tags,
  Tag,
  Plus,
  Search,
  TrendingUp,
  TrendingDown,
  Pencil,
  Trash2,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'

import Button from '../../components/Button/Button'
import Input from '../../components/Input/Input'
import Select from '../../components/Select/Select'
import Modal from '../../components/Modal/Modal'

import CategoryForm from '../../components/CategoryForm/CategoryForm'

import { useCategories } from '../../hooks/useCategories'

import { CATEGORY_ICONS } from '../../constants/categories'

import './Categorias.css'

const filterOptions = [
  { value: 'all', label: "Todos os tipos" },
  { value: 'income', label: 'Receitas' },
  { value: 'expense', label: 'Despesas' }
];


function Categorias() {

  const {
    categories,
    loading,
    error,
    reload,
    addCategory,
    editCategory,
    removeCategory
  } = useCategories();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const [modalOpen, setModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [submitting, setSubmitting] = useState(false);

  const [formError, setFormError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [sortOrder, setSortOrder] = useState('asc');

  // Indicadores
  const totalIncome = categories.filter(
    (category) => category.type === 'income'
  ).length;


  const totalExpense = categories.filter(
    (category) => category.type === 'expense'
  ).length;

  // Filtros
  const filteredCategories = categories.filter(
    (category) => {

      const matchesSearch = category.name
        .toLocaleLowerCase('pt-BR')
        .includes(
          search.trim().toLocaleLowerCase('pt-BR')
        );

      const matchesType =
        typeFilter === 'all' ||
        category.type === typeFilter;

      return matchesSearch && matchesType;
    }
  );

  const sortedCategories = [...filteredCategories].sort(
    (a,b) => {

      if(sortOrder === 'asc') {

        return a.name.localeCompare(
          b.name,
          'pt-BR'
        );
      }

      return b.name.localeCompare(
        a.name,
        'pt-BR'
      )
    }
  )

  // Abrir formulário de cadastro
  function handleNewCategory() {
    setSelectedCategory(null);
    setFormError('');
    setFeedback('');
    setModalOpen(true);
  }

  // Abrir Formulário de edição
  function handleEditCategory(category) {
    setSelectedCategory(category)
    setFormError('')
    setFeedback('')
    setModalOpen(true)
  }

  //Fechar formulário
  function closeModal() {
    if (submitting) {
      return;
    }

    setModalOpen(false)
    setSelectedCategory(null)
    setFormError('')
  }

  // Cadastrar ou atualizar
  async function handleSave(category) {
    if (submitting) {
      return;
    }

    setSubmitting(true)
    setFormError('');

    try {
      if (selectedCategory) {

        await editCategory(
          selectedCategory.id,
          category
        );

        setFeedback(
          'Categoria atualizada com sucesso!'
        );

      } else {

        await addCategory(category);

        setFeedback(
          'Categoria cadastrada com sucesso!'
        );
      }

      setModalOpen(false);
      setSelectedCategory(null);

    } catch (error) {

      if (error.code === '23505') {

        setFormError(
          'Já existe uma categoria com esse nome e tipo. '
        );

      } else if (error.code === '23503') {

        setFormError(
          'Não foi possível alterar uma categoria vinculada a outros registros.'
        );

      } else {
        setFormError(
          'Não foi possível salvar a categoria. Tente novamente.'
        );
      }

    } finally {
      setSubmitting(false);
    }
  }

  // Solicitar confirmação de exclusão
  function handleDeleteCategory(category) {
    setDeleteTarget(category)
    setFormError('')
    setFeedback('')
  }

  function closeDeleteModal() {
    if (submitting) {
      return;
    }

    setDeleteTarget(null)
    setFormError('')
  }

  // Confirmar exclusão
  async function confirmDelete() {
    if (!deleteTarget || submitting) {
      return;
    }

    setSubmitting(true);
    setFormError('');

    try {
      await removeCategory(deleteTarget.id)

      setDeleteTarget(null);

      setFeedback('Categoria excluída com sucesso!');

    } catch (error) {

      if (error.code === '23503') {

        setFormError(
          'Esta categoria está vinculada a lançamentos financeiros e não pode ser excluída.'
        );

      } else {

        setFormError(
          'Não foi possível excluir categoria.'
        );
      }

    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="categories-page">
      {/* Cabeçalho */}

      <div className="categories-heading">
        <div>
          <h1>Categorias</h1>

          <p>Organize suas receitas e despesas.</p>

        </div>

        <Button
          onClick={handleNewCategory}
          disabled={loading || Boolean(error)}
        >
          <Plus size={19} />
          Nova categoria
        </Button>

      </div>

      {/* Cartões de resumo */}

      <div className="categories-summary">

        <div className="category-summary-card">

          <div className="category-summary-icon total">
            <Tags size={23} />
          </div>

          <div>
            <span>Total de categorias</span>

            <strong>
              {loading || error ? '-' : categories.length}
            </strong>
          </div>
        </div>

        <div className="category-summary-card">

          <div className="category-summary-icon income">
            <TrendingUp size={23} />
          </div>

          <div>
            <span>Receitas</span>

            <strong className="income-text">
              {loading || error ? '-' : totalIncome}
            </strong>
          </div>
        </div>

        <div className="category-summary-card">

          <div className="category-summary-icon expense">
            <TrendingDown size={23} />
          </div>

          <div>
            <span>Despesas</span>

            <strong className="expense-text">
              {loading || error ? '-' : totalExpense}
            </strong>
          </div>
        </div>

      </div>


      {/* Mensagem de sucesso */}
      {feedback && (
        <div className="categories-feedback" role="status">

          <span>{feedback}</span>

          <button
            type="button"
            onClick={() => setFeedback('')}
          >
            Fechar
          </button>
        </div>
      )}

      {/* Listagem */}
      <div className="categories-panel">

        <div className="categories-panel-heading">

          <h2>Minhas categorias</h2>

          <span>
            {filteredCategories.length} registro(s)
          </span>

        </div>

        <div className="categories-filters">

          <Input
            label="Pesquisar"
            icon={Search}
            placeholder="Pesquisar categoria..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <Select
            label="Filtrar por tipo"
            options={filterOptions}
            value={typeFilter}
            onChange={(event) => 
              setTypeFilter(event.target.value)
            }
          />

          <Select
            label="Ordenar por"
            options={[
              {value: 'asc', label: 'Nome: A - Z'},
              {value: 'desc', label: 'Nome: Z - A'}
            ]}
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          />
        </div>

        {/* Estado de carregamento */}

        {loading && (
          <div className="categories-state" role="status">

            <LoaderCircle 
              size={32} 
              className="category-spinner" 
            />

            <p>Carregando categorias...</p>

          </div>
        )}

        {/* Estado de erro */}
        {!loading && error && (

          <div className="categories-state" role="alert">

            <AlertCircle size={36} />

            <p>{error}</p>

            <Button onClick={reload}>
              Tentar novamente
            </Button>

          </div>
        )}


        {/* Estado vazio */}
        {!loading && !error && filteredCategories.length === 0 && (

          <div className="categories-state">

            <div className="categories-empty-icon">
              <Tags size={32} />
            </div>

            <h3>
              {categories.length === 0
                ? 'Nenhuma categoria cadastrada'
                : 'Nenhuma categoria encontrada'
              }
            </h3>

            <p>
              {categories.length === 0
                ? 'Crie sua primeira categoria para começar.'
                : 'Tente alterar os filtros da pesquisa'
              }
            </p>

            {categories.length === 0 ? (

              <Button onClick={handleNewCategory}>
                <Plus size={18} />
                Criar categoria
              </Button>

            ) : (

              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setTypeFilter('all')
                }}
              >
                Limpar filtros
              </Button>

            )}

          </div>

        )}

        {/* Categorias cadastradas */}
        {!loading && 
          !error && 
          filteredCategories.length > 0 && (

          <div className="categories-list">
            {sortedCategories.map((category) => {

              const Icon = CATEGORY_ICONS[category.icon] || Tag;

              return (
                <div className="category-item" key={category.id}>

                  <div className="category-item-info">

                    <div className="category-item-icon"
                      style={{
                        color: category.color,
                        backgroundColor: `${category.color}19`
                      }}>

                      <Icon size={23} />
                    </div>

                    <div className="category-item-details">
                      <strong>
                        {category.name}
                      </strong>

                      <span className={`category-type ${category.type
                        }`}>

                        {category.type === 'income' ? 'Receita' : 'Despesa'}

                      </span>
                    </div>
                  </div>

                  <div className="category-item-actions">
                    <button
                      className="category-action edit"
                      aria-label={`Editar ${category.name}`}
                      title="Editar categoria"
                      onClick={() => handleEditCategory(category)}
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      type="button"
                      className="category-action delete"
                      aria-label={`Excluir ${category.name}`}
                      title="Excluir categoria"
                      onClick={() => handleDeleteCategory(category)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              )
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
          selectedCategory
            ? 'Editar categoria'
            : 'Nova categoria'
        }
      >

        {modalOpen && (

          <CategoryForm
            key={selectedCategory?.id || 'new'}
            category={selectedCategory}
            onSubmit={handleSave}
            onCancel={closeModal}
            submitting={submitting}
            error={formError}
          />
        )}
      
      </Modal>

        {/* Modal de confirmação da exclusão */}

        <Modal
          isOpen={Boolean(deleteTarget)}
          onClose={closeDeleteModal}
          title="Excluir categoria"
          size="sm"
          busy={submitting}
        >

        <div className="category-delete-content">
          <div className="category-delete-icon">
            <Trash2 size={28} />
          </div>

          <h3>Deseja excluir esta categoria?</h3>

          <p>
            A categoria{' '}
            <strong>{deleteTarget?.name}</strong>{' '}
            será removida permanentemente.
            Esta ação não pode ser desfeita.
          </p>

          {formError && (
            <div className="category-form-error" role="alert">
              {formError}
            </div>
          )}

          <div className="category-form-actions">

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
                    className="category-spinner" 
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

    </section >
  );
}

export default Categorias;