import { useState, useId } from "react"
import { Eye, EyeOff } from "lucide-react"

import './Input.css'

function Input({
    label, 
    type = 'text',
    icon: Icon,
    error,
    ...props
}) {

    const id = useId()

    const [showPassword, setShowPassword] = useState(false)
    
    const isPassworsd = type === 'password'

    const inputType = isPassworsd && showPassword
        ? 'text'
        : type


    return (
        <div className="input-group">
            <label htmlFor={id}>
                {label}
            </label>

            <div className={`input-wrapper ${error ? 'input-wrapper--error' : ''}`}>
                {Icon && (
                    <Icon
                        size={19}
                        className="input-icon"
                    />
                )}

                <input
                    {...props}
                    id={id}
                    type={inputType}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}--error` : undefined}
                />

                {isPassworsd && (
                    <button
                        type="button"
                        className="input-toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    >
                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                )}
            </div>

            {error && (
                <span id={`${id}--error`} className="input-error">
                    {error}
                </span>
            )}
        </div>
    )
}

export default Input