import { useState } from "react";
import { Link } from "react-router";

import {
    Wallet,
    Mail,
    Lock,
    ArrowRight
} from "lucide-react"

import Input from '../../components/Input/Input'
import Button from "../../components/Button/Button";

import '../../styles/auth.css'

function Login() {
    return (
        <section className="auth-card">
            <div className="auth-card-icon">
                <Wallet size={28} />
            </div>
        </section>
    )
}

export default Login