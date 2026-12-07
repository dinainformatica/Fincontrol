import { Routes, Route } from "react-router";

import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'

import PrivateRoute from './PrivateRoutes'
import PublicRoute from './PublicRoute'

import Dashboard from '../pages/Darshboard/Dashboard'
import Receitas from "../pages/Receitas/Receitas";
import Despesas from "../pages/Despesas/Despesas";
import Compras from '../pages/Compras/Compras'
import Abastecimento from "../pages/Abastecimentos/Abastecimentos";
import Categorias from '../pages/Categorias/Categorias'
import Relatorios from "../pages/Relatorios/Relatorios";
import Configuracoes from "../pages/Configuracoes/Configuracoes";
import NotFound from '../pages/NotFound/NotFound'

import Login from '../pages/Login/Login'
import Cadastro from '../pages/Cadastro/Cadastro'

function AppRoutes() {
    return (
        <Routes>

            {/* Rotas públicas */}

            <Route element={<PublicRoute />}>
                <Route element={<AuthLayout />}>

                    <Route path="login" element={<Login />} />

                    <Route path="cadastro" element={<Cadastro />} />
                </Route>
            </Route>


            {/* Futuras rotas privadas */}

            <Route element={<PrivateRoute />}>

                <Route element={<MainLayout />}>

                    <Route index element={<Dashboard />} />
                    <Route path="/receitas" element={<Receitas />} />

                    <Route path="/despesas" element={<Despesas />} />

                    <Route path="/compras" element={<Compras />} />

                    <Route path="/abastecimento" element={<Abastecimento />} />

                    <Route path="/categorias" element={<Categorias />} />

                    <Route path="/relatorios" element={<Relatorios />} />

                    <Route path="/configuracoes" element={<Configuracoes />} />

                    <Route path="*" element={<NotFound />} />

                </Route>
            </Route>

        </Routes>
    )
}

export default AppRoutes;