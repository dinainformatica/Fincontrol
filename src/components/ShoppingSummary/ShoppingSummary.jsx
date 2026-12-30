import {
    ClipboardList,
    ShoppingCart,
    CircleCheck,
    Wallet
} from 'lucide-react';

import './ShoppingSummary.css';

const formatCurrency = (value) =>
    new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);

function ShoppingSummary({ lists = [] }) {

    const totalLists = lists.length;

    const inProgress = lists.filter(
        list => list.status === 'in_progress'
    ).length;

    const completed = lists.filter(
        list => list.status === 'completed'
    ).length;

    const totalAmount = lists.reduce(
        (total, list) =>
            total + Math.round(Number(list.total || 0) * 100),
        0
    ) / 100;

    const indicators = [
        {
            label: 'Total de listas',
            value: totalLists,
            icon: ClipboardList,
            color: 'blue'
        },
        {
            label: 'Em andamento',
            value: inProgress,
            icon: ShoppingCart,
            color: 'orange'
        },
        {
            label: 'Finalizadas',
            value: completed,
            icon: CircleCheck,
            color: 'green'
        },
        {
            label: 'Total das listas',
            value: formatCurrency(totalAmount),
            icon: Wallet,
            color: 'purple'
        }
    ];

    return (
        <div className="shopping-summary">

            {indicators.map(indicator => {

                const Icon = indicator.icon;

                return (
                    <article
                        key={indicator.label}
                        className="shopping-summary-card"
                    >

                        <div
                            className={`shopping-summary-icon ${indicator.color}`}
                        >
                            <Icon size={22} />
                        </div>

                        <div className="shopping-summary-info">

                            <span>{indicator.label}</span>

                            <strong>{indicator.value}</strong>

                        </div>

                    </article>
                );

            })}

        </div>
    );
}

export default ShoppingSummary;