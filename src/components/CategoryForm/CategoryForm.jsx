import { useState } from "react"

import {
    Tag,
    Check,
    Save,
    LoaderCircle
} from 'lucide-react'

import Input from '../Input/Input'
import Select from '../Select/Select'
import Button from '../Button/Button'

import {
    CATEGORY_TYPES,
    CATEGORY_COLORS,
    CATEGORY_ICONS,
    DEFAULT_CATEGORY
} from '../../constants/categories'

import './CategoryForm.css'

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

    const SelectedIcon = CATEGORY_ICONS[formData.icon] || Tag;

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

    return(
        <div>
            CategoryForm
        </div>
    )
}

export default CategoryForm