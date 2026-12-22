import { formatCurrency } from "../../utils/currency"

import './SummaryCard.css'

function SummaryCard({
    title,
    value,
    icon: Icon,
    variant = 'info',
    valueVariant = 'primary',
    description
}) {

    return (
        <article className="kpi-card">
            <div className="kpi-card-header">
                <span className="kpi-label">
                    {title}
                </span>

                {Icon && (
                    <div className={`kpi-icon kpi-icon-${variant}`}>
                        <Icon size={20} />
                    </div>
                )}
            </div>

            <strong className={`kpi-value kpi-value-${valueVariant}`}>
                {formatCurrency(value)}
            </strong>

            {description && (
                <span className="kpi-subtext">
                    {description}
                </span>
            )}
        </article>
    )
}

export default SummaryCard