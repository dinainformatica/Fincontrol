import { useId } from "react"
import { ChevronDown } from "lucide-react"

import './Select.css'

function Select({
    label,
    options = [],
    error,
    ...props
}) {

    const id = useId();

    return(
        <div className="select-group">
            {label && (
                <label htmlFor={id}>
                    {label}
                </label>
            )}

            <div className={`select-wrapper ${error ? 'select-wrapper--erro' : ''}`}>

                <select
                    {...props}
                    id={id}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                >
                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>

                <ChevronDown
                    size={18}
                    className="select-icon"
                />
            </div>

            {error && (
                <span id={`${id}-error`} className="select-error">
                    {error}
                </span>
            )}
        </div>
    )
}

export default Select