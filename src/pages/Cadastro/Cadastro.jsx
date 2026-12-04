import { useState } from "react"
import { Link } from "react-router"

import {
    User,
    UserPlus,
    Mail,
    Lock,
    ArrowRight
} from 'lucide-react'

import Input from '../../components/Input/Input'
import Button from '../../components/Button/Button'

import '../../styles/auth.css'

function Cadastro() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    function handleChange(event) {

        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

        setErrors((previousErrors) => ({
            ...previousErrors,
            [name]: ''
        }));

        setMessage('');
    }

    function validateForm() {

        const newErrors = {};

        if (formData.name.trim().length < 3) {
            newErrors.name = 'Informe seu nome completo.';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Informe seu e-mail.';
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email.trim()
            )
        ) {
            newErrors.email = 'Informe um e-mail válido.';
        }

        if (formData.password.length < 8) {
            newErrors.password =
                'A senha deve possuir pelo menos 8 caracteres.';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Confirme sua senha.';
        } else if (
            formData.password !== formData.confirmPassword
        ) {
            newErrors.confirmPassword = 'As senhas não coincidem.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit(event) {
        event.preventDefault();

        setMessage('');

        if (!validateForm()) {
            return;
        }

        // Na próxima aula, criaremos o usuário no Supabase.

        setMessage('Cadastro validado! A criação da conta será integrada na próxima aula.');
    }

    return (
        <section className="auth-card">
            <div className="auth-card-icon">
                <UserPlus size={28} />
            </div>

            <div className="auth-heading">
                <h1>Crie sua conta</h1>
                <p>Comece a organizar sua vida financeira.</p>
            </div>

            <form
                className="auth-form"
                onSubmit={handleSubmit}
                noValidate
            >
                <Input
                    label="Nome completo"
                    name="name"
                    icon={User}
                    placeholder="Digite seu nome"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                />

                <Input
                    label="E-mail"
                    name="email"
                    type="email"
                    icon={Mail}
                    placeholder="seu@email.com"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    required
                />

                <Input
                    label="Senha"
                    name="password"
                    type="password"
                    icon={Lock}
                    placeholder="Crie uma senha"
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    required
                />

               <div className="password-indicator">
                    <span className="auth-password-hint">
                        {formData.password.length}/8 caracteres
                    </span>

                    <div className="password-track">

                        <div className="
                            password-progress"
                            style={{
                                width: `${Math.min(
                                    formData.password.length / 8 * 100,
                                    100
                                )}%`,
                                backgroundColor: formData.password.length >= 8
                                    ? 'var(--success)'
                                    : 'var(--warning'
                            }}
                        >

                        </div>
                    </div>
               </div>

                <Input
                    label="Confirmar sua senha"
                    name="confirmPassword"
                    type="password"
                    icon={Lock}
                    placeholder="Confirme sua senha"
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                    required
                />

                {message && (
                    <div className="auth-message" role="status">
                        {message}
                    </div>
                )}

                <Button type="submit">
                    Criar conta
                    <ArrowRight size={18} />
                </Button>

            </form>

            <div className="auth-footer">
                Já possui uma conta? {' '}
                <Link to="/login" className="auth-link">
                    Fazer login
                </Link>
            </div>
        </section>
    )
}

export default Cadastro