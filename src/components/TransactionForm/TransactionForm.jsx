import { useState, useId } from "react"

import {
    FileText,
    CalendarDays,
    DollarSign,
    Save,
    LoaderCircle
} from 'lucide-react'

import Input from '../Input/Input'
import Select from "../Select/Select"
import Button from "../Button/Button"

import {
    toLocalDateString
} from '../../utils/dates'

import './TransactionForm.css'

function TransactionForm({
    type, 
    transaction,
    categories,
    onSubmit,
    onCancel,
    submitting = false,
    error = ''
}) {

    const isIncome = type === 'iscome';

    const notesId = useId();

    const [formData, setFormData] = useState(() => ({
        description: transaction?.description || '',
        category_id: transaction?.category_id || '',
        amount: transaction
            ? String(transaction.amount)
            : '',

        due_date: transaction?.due_date || toLocalDateString(),

        status: transaction?.status || 'pending',

        payment_date: transaction?.payment_date || '',
        notes: transaction?.notes || ''
    }));

    const [errors, setErrors] = useState({});

    const categoryOptions = [
        {
            value: '',
            label: 'Selecione uma categoria'
        },

        ...categories
        .filter((category) => category.type === type)

        .map((category) => ({
            value: category.id,
            label: category.name
        }))
    ]

    function handleChange(event) {
        const {name, value } = event.target;

        setFormData((previous) => {
            if (name === 'status') {
                return {
                    ...previous,
                    status: value,

                    payment_date: value === 'completed'
                        ? previous.payment_date ||
                            toLocalDateString()
                        : ''
                };
            }

            return {
                ...previous,
                [name]: value
            };
        });

        setErrors((previous) => ({
            ...previous,
            [name]: ''
        }));
    }

    function validateForm() {
        const newErrors = {};

        if(formData.description.trim().length < 2 ||
            formData.description.trim().length > 150    
        ) {
            newErrors.description = 'Informe uma descrição entre 2 e 150 caracteres.'
        }

        const validCategory = categories.some(
            (category) => 
                category.id === formData.category_id &&
                category.type === type
        );
    }


    return (
        <div>
            TransactionForm
        </div>
    )
}

export default TransactionForm