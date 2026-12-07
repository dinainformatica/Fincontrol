import { use, useState } from "react";
import { Link } from "react-router";

import { useAuth } from '../../hooks/useAuth';
import { getAuthErrorMessage } from '../../utils/authErrors';

import {
    Wallet,
    Mail,
    Lock,
    ArrowRight,
    LoaderCircle
} from "lucide-react"

import Input from '../../components/Input/Input'
import Button from "../../components/Button/Button";

import '../../styles/auth.css'

function Login() {
    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [errors, setErrors] = useState({})

    const { signIn } = useAuth();

    const [submitting, setSubmitting] = useState(false);
    const [authError, setAuthError] = useState('')

    function validateForm() {

        const newErrors = {};

        if(!email.trim()) {
            newErrors.email = 'Informe seu e-mail.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = 'Informe um e-mail válido.'
        }

        if(!password) {
            newErrors.password = 'Informe sua senha';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    async function handleSubmit(event) {
        event.preventDefault();

       if (submitting) {
        return;
       }

       setAuthError('');

       if (!validateForm()) {
        return;
       }

       try {

        setSubmitting(true);

        await signIn(email, password);

       } catch (error) {
        setAuthError(getAuthErrorMessage(error));
       } finally {
        setSubmitting(false);
       }
    }


    return (
        <section className="auth-card">
            <div className="auth-card-icon">
                <Wallet size={28} />
            </div>

            <div className="auth-heading">
                <h1>Bem-vindo de volta!</h1>

                <p>Entre na sua conta para gerenciar suas finanças.</p>
            </div>

            <form
                className="auth-form"
                onSubmit={handleSubmit}
                noValidate
            >
                <Input
                    label="E-mail"
                    type="email"
                    icon={Mail}
                    placeholder="seu@email.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                        setEmail(event.target.value)
                        setAuthError('')

                        setErrors((previousErrors) => ({
                            ...previousErrors,
                            email: ''
                        }));
                    }}
                    error={errors.email}
                    required
                />

                <Input
                    label="Senha"
                    type="password"
                    icon={Lock}
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
                    onChange={(event) => {
                        setPassword(event.target.value)
                        setAuthError('');

                        setErrors((previousErrors) => ({
                            ...previousErrors,
                            password: ''
                        }));
                    }}
                    error={errors.password}
                    required
                />

                {authError && (
                    <div className="auth-error" role="alert">
                        {authError}
                    </div>
                )}

                <Button 
                    type="submit"
                    disabled={submitting}
                >
                    {submitting ? (
                        <>
                            <LoaderCircle
                                size={18}
                                className="auth-spinner"
                            />

                            Entrando...
                        </>
                    ) : (
                        <>
                            Entrar
                            <ArrowRight size={18} />
                        </>
                    )}
                </Button>
            </form>

            <div className="auth-footer">
                Ainda não possui uma conta?{' '}
                <Link to="/cadastro" className="auth-link">
                    Criar conta
                </Link>
            </div>
        </section>
    )
}

export default Login