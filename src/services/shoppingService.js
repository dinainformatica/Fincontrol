import { supabase } from './supabase';

import {
    calculateShoppingSummary,
    SHOPPING_STATUS
} from '../utils/shopping';

const PAGE_SIZE = 100;

/* Validação de identificadores */

function validateId(id, message) {

    if (!id) {

        throw new Error(message);

    }

}

/* Retorna apenas os campos permitidos */

function pickFields(values, fields) {

    return Object.fromEntries(

        fields
            .filter(field => values[field] !== undefined)
            .map(field => [field, values[field]])

    );

}

/* Consulta paginada */

async function fetchAllRows(buildQuery) {

    const records = [];

    let offset = 0;

    while (true) {

        const { data, error } = await buildQuery()
            .range(
                offset,
                offset + PAGE_SIZE - 1
            );

        if (error) {
            throw error;
        }

        const rows = data ?? [];

        records.push(...rows);

        if (rows.length < PAGE_SIZE) {
            break;
        }

        offset += PAGE_SIZE;

    }

    return records;

}

/* =========================================
   CONSULTAS
========================================= */

/* Busca todas as listas do usuário */

export async function getShoppingLists(userId) {

    validateId(
        userId,
        'Usuário não identificado.'
    );

    return fetchAllRows(() =>

        supabase
            .from('shopping_lists')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', {
                ascending: false
            })
            .order('id', {
                ascending: true
            })

    );

}

/* Busca uma lista específica */

export async function getShoppingListById(listId) {

    validateId(
        listId,
        'Lista não identificada.'
    );

    const { data, error } = await supabase

        .from('shopping_lists')
        .select('*')
        .eq('id', listId)
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* Busca os produtos de uma lista */

export async function getShoppingListItems(listId) {

    validateId(
        listId,
        'Lista não identificada.'
    );

    return fetchAllRows(() =>

        supabase
            .from('shopping_list_items')
            .select('*')
            .eq('shopping_list_id', listId)
            .order('is_purchased', {
                ascending: true
            })
            .order('created_at', {
                ascending: true
            })
            .order('id', {
                ascending: true
            })

    );

}

/* Busca uma lista com seus produtos e indicadores */

export async function getShoppingListDetails(listId) {

    const list = await getShoppingListById(listId);

    const items = await getShoppingListItems(listId);

    const summary = calculateShoppingSummary(
        items,
        list.budget
    );

    return {
        ...list,
        ...summary,
        items
    };

}

/* Busca todas as listas com seus indicadores */

export async function getShoppingListsWithSummary(userId) {

    const lists = await getShoppingLists(userId);

    if (lists.length === 0) {
        return [];
    }

    const listIds = lists.map(list => list.id);

    const items = [];

    const batchSize = 50;

    for (
        let index = 0;
        index < listIds.length;
        index += batchSize
    ) {

        const batch = listIds.slice(
            index,
            index + batchSize
        );

        const batchItems = await fetchAllRows(() =>

            supabase
                .from('shopping_list_items')
                .select('*')
                .in('shopping_list_id', batch)
                .order('id', {
                    ascending: true
                })

        );

        items.push(...batchItems);

    }

    const itemsByList = new Map();

    for (const item of items) {

        const listId = item.shopping_list_id;

        if (!itemsByList.has(listId)) {

            itemsByList.set(listId, []);

        }

        itemsByList.get(listId).push(item);

    }

    return lists.map(list => {

        const listItems =
            itemsByList.get(list.id) ?? [];

        const summary = calculateShoppingSummary(
            listItems,
            list.budget
        );

        return {
            ...list,
            ...summary
        };

    });

}

/* =========================================
   GERENCIAMENTO DE LISTAS
========================================= */

/* Cadastra uma nova lista */

export async function createShoppingList(
    userId,
    values
) {

    validateId(
        userId,
        'Usuário não identificado.'
    );

    const payload = {

        user_id: userId,

        name: String(values.name ?? '').trim(),

        description:
            values.description?.trim() || null,

        budget:
            values.budget === '' ||
            values.budget === undefined
                ? null
                : values.budget,

        status: SHOPPING_STATUS.PLANNED

    };

    if (!payload.name) {

        throw new Error(
            'Informe o nome da lista.'
        );

    }

    const { data, error } = await supabase

        .from('shopping_lists')
        .insert(payload)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* Atualiza uma lista */

export async function updateShoppingList(
    listId,
    values
) {

    validateId(
        listId,
        'Lista não identificada.'
    );

    const payload = pickFields(values, [
        'name',
        'description',
        'budget'
    ]);

    if ('name' in payload) {

        payload.name =
            String(payload.name ?? '').trim();

        if (!payload.name) {

            throw new Error(
                'Informe o nome da lista.'
            );

        }

    }

    if ('description' in payload) {

        payload.description =
            payload.description?.trim() || null;

    }

    if (payload.budget === '') {

        payload.budget = null;

    }

    if (Object.keys(payload).length === 0) {

        throw new Error(
            'Nenhuma alteração informada.'
        );

    }

    const { data, error } = await supabase

        .from('shopping_lists')
        .update(payload)
        .eq('id', listId)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* Exclui uma lista */

export async function deleteShoppingList(listId) {

    validateId(
        listId,
        'Lista não identificada.'
    );

    const { data, error } = await supabase

        .from('shopping_lists')
        .delete()
        .eq('id', listId)
        .select('id')
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* Atualiza o status da lista */

export async function updateShoppingListStatus(
    listId,
    status
) {

    validateId(
        listId,
        'Lista não identificada.'
    );

    const allowedStatus = [
        SHOPPING_STATUS.PLANNED,
        SHOPPING_STATUS.IN_PROGRESS
    ];

    if (!allowedStatus.includes(status)) {

        throw new Error(
            'Status inválido para esta operação.'
        );

    }

    const { data, error } = await supabase

        .from('shopping_lists')
        .update({ status })
        .eq('id', listId)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* =========================================
   GERENCIAMENTO DE PRODUTOS
========================================= */

/* Cadastra um produto */

export async function createShoppingItem(
    listId,
    values
) {

    validateId(
        listId,
        'Lista não identificada.'
    );

    const payload = {

        shopping_list_id: listId,

        name: String(values.name ?? '').trim(),

        quantity: values.quantity ?? 1,

        weight: values.weight === ''
            ? null
            : values.weight ?? null,

        unit: values.unit ?? 'un',

        pricing_type:
            values.pricing_type ?? 'unit',

        unit_price: values.unit_price === ''
            ? null
            : values.unit_price ?? null,

        category:
            values.category?.trim() || null,

        notes:
            values.notes?.trim() || null,

        is_purchased: false

    };

    if (!payload.name) {

        throw new Error(
            'Informe o nome do produto.'
        );

    }

    const { data, error } = await supabase

        .from('shopping_list_items')
        .insert(payload)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* Atualiza um produto */

export async function updateShoppingItem(
    itemId,
    values
) {

    validateId(
        itemId,
        'Produto não identificado.'
    );

    const payload = pickFields(values, [

        'name',
        'quantity',
        'weight',
        'unit',
        'pricing_type',
        'unit_price',
        'category',
        'notes'

    ]);

    if ('name' in payload) {

        payload.name =
            String(payload.name ?? '').trim();

        if (!payload.name) {

            throw new Error(
                'Informe o nome do produto.'
            );

        }

    }

    if (payload.unit_price === '') {
        payload.unit_price = null;
    }

    if (payload.weight === '') {
        payload.weight = null;
    }

    if ('category' in payload) {

        payload.category =
            payload.category?.trim() || null;

    }

    if ('notes' in payload) {

        payload.notes =
            payload.notes?.trim() || null;

    }

    if (Object.keys(payload).length === 0) {

        throw new Error(
            'Nenhuma alteração informada.'
        );

    }

    const { data, error } = await supabase

        .from('shopping_list_items')
        .update(payload)
        .eq('id', itemId)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* Atualiza somente o preço */

export async function updateShoppingItemPrice(
    itemId,
    price
) {

    const normalizedPrice =
        typeof price === 'string'
            ? price.trim().replace(',', '.')
            : price;

    const value =
        normalizedPrice === '' ||
        normalizedPrice === null ||
        normalizedPrice === undefined
            ? null
            : Number(normalizedPrice);

    if (
        value !== null &&
        (!Number.isFinite(value) || value < 0)
    ) {

        throw new Error(
            'Informe um preço válido.'
        );

    }

    return updateShoppingItem(itemId, {
        unit_price: value
    });

}

/* Marca ou desmarca um produto */

export async function toggleShoppingItemPurchased(
    itemId,
    isPurchased
) {

    validateId(
        itemId,
        'Produto não identificado.'
    );

    if (typeof isPurchased !== 'boolean') {

        throw new Error(
            'Status de compra inválido.'
        );

    }

    const { data, error } = await supabase

        .from('shopping_list_items')
        .update({
            is_purchased: isPurchased
        })
        .eq('id', itemId)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;

}

/* Exclui um produto */

export async function deleteShoppingItem(itemId) {

    validateId(
        itemId,
        'Produto não identificado.'
    );

    const { data, error } = await supabase

        .from('shopping_list_items')
        .delete()
        .eq('id', itemId)
        .select('id')
        .single();

    if (error) {
        throw error;
    }

    return data;

}