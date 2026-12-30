export const SHOPPING_STATUS = {
    PLANNED: 'planned',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed'
};

export const SHOPPING_UNITS = [
    { value: 'un', label: 'Unidade' },
    { value: 'kg', label: 'Quilograma' },
    { value: 'g', label: 'Grama' },
    { value: 'l', label: 'Litro' },
    { value: 'ml', label: 'Mililitro' },
    { value: 'pack', label: 'Pacote' },
    { value: 'box', label: 'Caixa' },
    { value: 'dozen', label: 'Dúzia' }
];

export const SHOPPING_PRICING_TYPES = [
    { value: 'unit', label: 'Por unidade' },
    { value: 'weight', label: 'Por quilograma' },
    { value: 'volume', label: 'Por litro' }
];

/* Verifica se o produto possui preço */

export function hasShoppingPrice(item) {

    return (
        item.unit_price !== null &&
        item.unit_price !== undefined &&
        item.unit_price !== '' &&
        Number.isFinite(Number(item.unit_price)) &&
        Number(item.unit_price) >= 0
    );

}

/* Calcula o subtotal em centavos */

export function calculateShoppingItemCents(item) {

    if (!hasShoppingPrice(item)) {
        return null;
    }

    const quantity = Number(item.quantity);
    const weight = Number(item.weight);
    const price = Math.round(Number(item.unit_price) * 100);

    if (!Number.isFinite(quantity) || quantity <= 0) {
        return null;
    }

    switch (item.pricing_type) {

        case 'unit':

            return Math.round(quantity * price);

        case 'weight': {

            if (
                !Number.isFinite(weight) ||
                weight <= 0 ||
                !['kg', 'g'].includes(item.unit)
            ) {
                return null;
            }

            const kilograms =
                item.unit === 'g'
                    ? weight / 1000
                    : weight;

            return Math.round(
                quantity * kilograms * price
            );

        }

        case 'volume': {

            if (
                !Number.isFinite(weight) ||
                weight <= 0 ||
                !['l', 'ml'].includes(item.unit)
            ) {
                return null;
            }

            const liters =
                item.unit === 'ml'
                    ? weight / 1000
                    : weight;

            return Math.round(
                quantity * liters * price
            );

        }

        default:

            return null;

    }

}

/* Calcula o subtotal em reais */

export function calculateShoppingItemSubtotal(item) {

    const cents = calculateShoppingItemCents(item);

    return cents === null
        ? null
        : cents / 100;

}

/* Calcula os indicadores de uma lista */

export function calculateShoppingSummary(
    items = [],
    budget = null
) {

    let totalCents = 0;
    let purchasedCents = 0;

    let purchasedCount = 0;
    let missingPriceCount = 0;

    for (const item of items) {

        const subtotal =
            calculateShoppingItemCents(item);

        if (item.is_purchased) {
            purchasedCount++;
        }

        if (subtotal === null) {

            missingPriceCount++;
            continue;

        }

        totalCents += subtotal;

        if (item.is_purchased) {

            purchasedCents += subtotal;

        }

    }

    const itemCount = items.length;

    const pendingCount =
        itemCount - purchasedCount;

    const hasBudget =
        budget !== null &&
        budget !== undefined &&
        budget !== '';

    const budgetCents = hasBudget
        ? Math.round(Number(budget) * 100)
        : null;

    const progress = itemCount > 0
        ? purchasedCount / itemCount * 100
        : 0;

    return {

        total: totalCents / 100,

        purchased_total: purchasedCents / 100,

        pending_total:
            (totalCents - purchasedCents) / 100,

        item_count: itemCount,

        purchased_count: purchasedCount,

        pending_count: pendingCount,

        missing_price_count: missingPriceCount,

        progress: Number(progress.toFixed(2)),

        remaining_budget: hasBudget
            ? (budgetCents - totalCents) / 100
            : null,

        over_budget: hasBudget
            ? totalCents > budgetCents
            : false,

        is_total_complete: missingPriceCount === 0

    };

}