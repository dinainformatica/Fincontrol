import { useState } from 'react';

import {
  Tag,
  Check,
  Save,
  LoaderCircle
} from 'lucide-react';

import Input from '../Input/Input';
import Select from '../Select/Select';
import Button from '../Button/Button';

import {
  CATEGORY_TYPES,
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  DEFAULT_CATEGORY
} from '../../constants/categories';

import './CategoryForm.css';

function CategoryForm({
  category,
  onSubmit,
  onCancel,
  submitting = false,
  error = ''
}) {

  const [formData, setFormData] = useState(() => {

    if (category) {

      return {
        name: category.name,
        type: category.type,
        color: category.color,
        icon: category.icon
      };

    }

    return { ...DEFAULT_CATEGORY };

  });

  const [errors, setErrors] = useState({});

  const SelectedIcon =
    CATEGORY_ICONS[formData.icon] || Tag;

  function updateField(name, value) {

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ''
    }));

  }

  function handleChange(event) {

    const { name, value } = event.target;

    updateField(name, value);

  }

  function handleSubmit(event) {

    event.preventDefault();

    if (submitting) {
      return;
    }

    const newErrors = {};

    const name = formData.name.trim();

    if (name.length < 2 || name.length > 60) {

      newErrors.name =
        'Informe um nome entre 2 e 60 caracteres.';

    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onSubmit({
      ...formData,
      name
    });

  }

  return (
    <form
      className="category-form"
      onSubmit={handleSubmit}
      noValidate
    >

      <Input
        label="Nome da categoria"
        name="name"
        icon={Tag}
        placeholder="Ex.: Supermercado"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        maxLength={60}
        disabled={submitting}
        required
      />

      <Select
        label="Tipo da categoria"
        name="type"
        options={CATEGORY_TYPES}
        value={formData.type}
        onChange={handleChange}
        disabled={submitting}
      />

      {/* Seletor de cores */}

      <div className="category-form-group">

        <span className="category-form-label">
          Cor da categoria
        </span>

        <div className="category-colors">

          {CATEGORY_COLORS.map((color) => (

            <button
              key={color}
              type="button"
              className={`category-color ${
                formData.color === color
                  ? 'selected'
                  : ''
              }`}
              style={{ backgroundColor: color }}
              onClick={() => updateField('color', color)}
              aria-label={`Selecionar cor ${color}`}
              aria-pressed={formData.color === color}
              disabled={submitting}
            >

              {formData.color === color && (
                <Check size={19} />
              )}

            </button>

          ))}

        </div>

      </div>

      {/* Seletor de ícones */}

      <div className="category-form-group">

        <span className="category-form-label">
          Ícone da categoria
        </span>

        <div className="category-icons">

          {Object.entries(CATEGORY_ICONS).map(
            ([name, Icon]) => (

              <button
                key={name}
                type="button"
                className={`category-icon-option ${
                  formData.icon === name
                    ? 'selected'
                    : ''
                }`}
                onClick={() => updateField('icon', name)}
                aria-label={`Selecionar ícone ${name}`}
                aria-pressed={formData.icon === name}
                disabled={submitting}
              >
                <Icon size={21} />
              </button>

            )
          )}

        </div>

      </div>

      {/* Prévia */}

      <div className="category-preview">

        <span className="category-preview-label">
          Prévia da categoria
        </span>

        <div className="category-preview-content">

          <div
            className="category-preview-icon"
            style={{
              color: formData.color,
              backgroundColor: `${formData.color}19`
            }}
          >

            <SelectedIcon size={24} />

          </div>

          <div>

            <strong>
              {formData.name || 'Nome da categoria'}
            </strong>

            <p>
              {formData.type === 'income'
                ? 'Receita'
                : 'Despesa'}
            </p>

          </div>

        </div>

      </div>

      {error && (
        <div className="category-form-error" role="alert">
          {error}
        </div>
      )}

      <div className="category-form-actions">

        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancelar
        </Button>

        <Button
          type="submit"
          disabled={submitting}
        >

          {submitting ? (
            <>
              <LoaderCircle
                size={18}
                className="category-spinner"
              />
              Salvando...
            </>
          ) : (
            <>
              <Save size={18} />
              Salvar categoria
            </>
          )}

        </Button>

      </div>

    </form>
  );
}

export default CategoryForm;