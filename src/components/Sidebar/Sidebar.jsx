import { useState } from 'react';

import { useAuth } from '../../hooks/useAuth';

import { getAuthErrorMessage } from '../../utils/authErrors';

import { 
    Wallet,
    LayoutDashboard,
    TrendingUp,
    TrendingDown,
    ShoppingCart,
    Fuel,
    Tags,
    ChartNoAxesCombined,
    Settings,
    LogOut,
    X,
    LoaderCircle
} from 'lucide-react';

import logo from '../../assets/logo.webp';

import "./Sidebar.css"
import { NavLink } from 'react-router';

const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Receitas', icon: TrendingUp, path: '/receitas' },
    { label: 'Despesas', icon: TrendingDown, path: 'despesas' },
    { label: 'Lista de compras', icon: ShoppingCart, path: '/compras' },
    { label: 'Abastecimento', icon: Fuel, path: '/abastecimento' },
    { label: 'Categorias', icon: Tags, path: '/categorias' },
    { label: 'Relatórios', icon: ChartNoAxesCombined, path: 'relatorios' },
    { label: 'Configurações', icon: Settings, path: '/configuracoes' },
]

function Sidebar({ isOpen, onClose}) {

    const { signOut } = useAuth();

    const [signinOut, setSigninOut] = useState(false);
    const [logoutError, setLogoutError] = useState('');

    async function handleLogout() {
        if(signinOut) {
            return
        }

        setLogoutError('');

        try {
            setSigninOut(true);

            await signOut()
        } catch (error) {
            setLogoutError(getAuthErrorMessage(error))
        } finally {
            setSigninOut(false)
        }
    }
    return (
       <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>

        <div className="sidebar-brand">
            <div className="sidebar-logo">
                <img src={logo} alt="logo" className='logo-img'/>
            </div>

            <div className="sidebar-brand-text">
                <h2>FinControl</h2>

                <span>Controle financeiro</span>
            </div>

            <button
                className='sidebar-close'
                onClick={onClose}
                aria-label="Fechar menu"
            >
                <X size={22} />
            </button>
        </div>

        <nav className='sidebar-nav'>
            <span className='sidebar-section-title'>
                Gerenciamento
            </span>

            {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}
                        onClick={onClose}
                    >
                        <Icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                )
            })}
        </nav>

        <div className="sidebar-footer">
            {logoutError && (
                <p className='sidebar-error' role='alert'>
                    {logoutError}
                </p>
            )}

            <button
                type='button'
                className='sidebar-link logout'
                onClick={handleLogout}
                disabled={signinOut}
            >
                {signinOut ? (
                    <LoaderCircle
                        size={20}
                        className='sidebar-spinner'
                    />
                ) : (
                    <LogOut size={20} />
                )}

                <span>
                    {signinOut ? 'Saindo...' : 'Sair'}
                </span>
                
            </button>
        </div>

       </aside>
    )
}

export default Sidebar