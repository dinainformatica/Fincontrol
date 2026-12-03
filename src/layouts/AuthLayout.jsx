import { Outlet } from "react-router"

import {
    Wallet,
    TrendingUp,
    ShieldCheck,
    ShoppingCart,
    CheckCircle2
} from "lucide-react"

import './AuthLayout.css'

const features = [
    {
        icon: Wallet,
        text: 'Controle suas receitas e despesas'
    }
]

function AuthLayout() {
    return (
        <div>
            AuthLayout
        </div>
    )
}

export default AuthLayout