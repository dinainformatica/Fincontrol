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
    toLocalDateString,
    getDefaultDueDate,
    addMonthsToDate,
    formatDate
} from '../../utils/dates'

import { Repeat } from "lucide-react"

import { formatCurrency } from '../../utils/currency';

import { MAX_YEAR } from '../../constants/months'

import { usePeriod } from '../../hooks/usePeriod'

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

    const isIncome = type === 'income';

    const notesId = useId();

    const { year, month } = usePeriod();

    const [isRecurring, setIsRecurring] = useState(false);

    const [recurrenceCount, setRecurrenceCount] = useState(12)

    const [formData, setFormData] = useState(() => ({
        description: transaction?.description || '',
        category_id: transaction?.category_id || '',
        amount: transaction
            ? String(transaction.amount)
            : '',

        due_date: transaction?.due_date || getDefaultDueDate(year, month),

        status: transaction?.status || 'pending',

        payment_date: transaction?.payment_date || '',
        notes: transaction?.notes || ''
    }));

    const [errors, setErrors] = useState({});

    const lastRecurringDate = isRecurring && formData.due_date ? addMonthsToDate(
        formData.due_date, recurrenceCount - 1
    ) : null;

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
        const { name, value } = event.target;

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

        if (formData.description.trim().length < 2 ||
            formData.description.trim().length > 150
        ) {
            newErrors.description = 'Informe uma descrição entre 2 e 150 caracteres.'
        }

        const validCategory = categories.some(
            (category) =>
                category.id === formData.category_id &&
                category.type === type
        );

        if (!validCategory) {

            newErrors.category_id =
                'Selecione uma categoria válida.';

        }

        const amount = Number(formData.amount);

        if (
            !Number.isFinite(amount) ||
            amount <= 0 ||
            amount > 9999999999.99 ||
            !/^\d+(\.\d{1,2})?$/.test(formData.amount)
        ) {

            newErrors.amount =
                'Informe um valor positivo com até duas casas decimais.';

        }

        if (!formData.due_date) {

            newErrors.due_date =
                'Informe a data de vencimento.';

        }

        if (formData.status === 'completed') {

            if (!formData.payment_date) {

                newErrors.payment_date =
                    'Informe a data de realização.';

            } else if (
                formData.payment_date > toLocalDateString()
            ) {

                newErrors.payment_date =
                    'A data não pode ser futura.';

            }

        }

        if (formData.notes.length > 1000) {

            newErrors.notes =
                'Utilize até 1000 caracteres.';

        }

        if (isRecurring && !transaction) {
            
            if (!Number.isInteger(recurrenceCount) || recurrenceCount < 2 || recurrenceCount > 24
            ) {

                newErrors.recurrence = 'Escolha entre 2 e 24 lançamentos.';
            } else if (
                lastRecurringDate && Number(lastRecurringDate.slice(0, 4)) > MAX_YEAR
            ) {
                newErrors.recurrence = 'O último vencimento ultrapassa o ano permitido.'
            }
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    }

    function handleSubmit(event) {

        event.preventDefault();

        if (submitting || !validateForm()) {
            return;
        }

        const transactionData = {

            description: formData.description.trim(),
            category_id: formData.category_id,
            amount: Number(formData.amount),
            due_date: formData.due_date,
            status: formData.status,
            payment_date: formData.status === 'completed'
                ? formData.payment_date
                : null,
            notes: formData.notes.trim()
        };

        const quantity = !transaction && isRecurring
            ? recurrenceCount
            : 1;

        onSubmit(transactionData, quantity)

    }


    return (
        <form
            className="transaction-form"
            onSubmit={handleSubmit}
        >
            <Input
                label="Descrição"
                name="description"
                icon={FileText}
                placeholder={
                    isIncome
                        ? 'Ex.: Salário mensal'
                        : 'Ex.: Energia elétrica'
                }
                value={formData.description}
                onChange={handleChange}
                error={errors.description}
                maxLength={150}
                disabled={submitting}
                required
            />

            <Select
                label="Categoria"
                name="category_id"
                options={categoryOptions}
                value={formData.category_id}
                onChange={handleChange}
                error={errors.category_id}
                disabled={submitting}
                required
            />

            <div className="transaction-form-grid">

                <Input
                    label="Valor (R$)"
                    name="amount"
                    type="number"
                    icon={DollarSign}
                    placeholder="0,00"
                    min="0.01"
                    max="9999999999.99"
                    step="0.01"
                    value={formData.amount}
                    onChange={handleChange}
                    error={errors.amount}
                    disabled={submitting}
                    required
                />

                <Input
                    label="Vencimento"
                    name="due_date"
                    type="date"
                    icon={CalendarDays}
                    value={formData.due_date}
                    onChange={handleChange}
                    error={errors.due_date}
                    disabled={submitting}
                    required
                />
            </div>

            <Select
                label="Situação"
                name="status"
                options={[
                    {
                        value: 'pending',
                        label: 'Pendente'
                    },
                    {
                        value: 'completed',
                        label: isIncome
                            ? 'Recebido'
                            : 'Pago'
                    }
                ]}
                value={formData.status}
                onChange={handleChange}
                disabled={submitting}
            />

            {formData.status === 'completed' && (
                <Input
                    label={
                        isIncome
                            ? 'Data do recebimento'
                            : 'Data do pagamento'
                    }
                    name="payment_date"
                    type="date"
                    icon={CalendarDays}
                    max={toLocalDateString()}
                    value={formData.payment_date}
                    onChange={handleChange}
                    error={errors.payment_date}
                    disabled={submitting}
                    required
                />
            )}

            <div className="transaction-notes">
                <label htmlFor={notesId}>
                    Observações (opcional)
                </label>

                <textarea
                    name="notes"
                    id={notesId}
                    rows={3}
                    placeholder="Informações adicionais..."
                    value={formData.notes}
                    onChange={handleChange}
                    maxLength={1000}
                    disabled={submitting}
                />

                <span>
                    {formData.notes.length}/1000 caracteres
                </span>
            </div>

            {!transaction && (

                <div className="transaction-recurrence">

                    <label className="recurrence-checkbox">

                        <input
                            type="checkbox"
                            checked={isRecurring}
                            onChange={(event) =>
                                setIsRecurring(event.target.checked)
                            }
                            disabled={submitting}
                        />

                        <Repeat size={19} />

                        <span>Repetir mensalmente</span>

                    </label>

                    <p>
                        Gere automaticamente lançamentos para
                        os próximos meses.
                    </p>

                    {isRecurring && (

                        <div className="recurrence-fields">

                            <Select
                                label="Quantidade total de lançamentos"
                                options={Array.from(
                                    { length: 23 },
                                    (_, index) => ({

                                        value: index + 2,

                                        label: `${index + 2} meses`

                                    })
                                )}
                                value={recurrenceCount}
                                onChange={(event) =>
                                    setRecurrenceCount(
                                        Number(event.target.value)
                                    )
                                }
                                disabled={submitting}
                            />

                            {errors.recurrence && (

                                <span className="input-error">

                                    {errors.recurrence}

                                </span>

                            )}

                            <div className="recurrence-preview">

                                <div>

                                    <span>Primeiro vencimento</span>

                                    <strong>
                                        {formatDate(formData.due_date)}
                                    </strong>

                                </div>

                                <div>

                                    <span>Último vencimento</span>

                                    <strong>
                                        {formatDate(lastRecurringDate)}
                                    </strong>

                                </div>

                                <div>

                                    <span>Valor mensal</span>

                                    <strong>

                                        {formatCurrency(
                                            Number(formData.amount) || 0
                                        )}

                                    </strong>

                                </div>

                                <div>

                                    <span>Valor total</span>

                                    <strong className="recurrence-total">

                                        {formatCurrency(

                                            (Number(formData.amount) || 0) *

                                            recurrenceCount

                                        )}

                                    </strong>

                                </div>

                            </div>

                            <small>
                                A quantidade inclui o primeiro lançamento.
                                Os próximos serão cadastrados como pendentes.
                            </small>

                        </div>

                    )}

                </div>

            )}

            {error && (
                <div className="transaction-error" role="alert">
                    {error}
                </div>
            )}

            <div className="transaction-form-actions">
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
                            <LoaderCircle size={18} className="transaction-spinner" />
                            Salvando...
                        </>

                    ) : (
                        <>
                            <Save size={18} />
                            Salvar {isIncome ? 'receita' : 'despesa'}
                        </>
                    )}
                </Button>
            </div>
        </form>
    )
}

export default TransactionForm