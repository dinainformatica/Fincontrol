import {
    Menu,
    Bell,
    CalendarDays
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth';

import './Header.css'


function Header({ onMenuClick }) {

    const { user } = useAuth();

    const fullName = user?.user_metadata?.full_name?.trim() || user?.email || 'Usuário';

    const firstName = fullName.split(' ')[0];

    const initials = fullName
        .split(/\s+/)
        .slice(0, 2)
        .map((name) => name.charAt(0))
        .join('')
        .toUpperCase();

    const currentDate = new Date().toLocaleDateString('pt-Br');


    return (
        <header className="header">
            <div className="header-left">
                <button
                    className="header-menu-button"
                    onClick={onMenuClick}
                    aria-label="Abrir menu"
                >
                    <Menu size={24} />
                </button>

                <span className="header-title">
                    Painel financeiro
                </span>
            </div>

            <div className="header-right">

                <div className="header-date">
                    <CalendarDays size={18} />
                    <span>{currentDate}</span>
                </div>

                <button className='header-notification' aria-label='Notificações'>
                    <Bell size={22} />
                </button>

                <div className="header-profile">

                    <div className="header-avatar">
                        {initials}
                    </div>

                    <div className="header-user-info">
                        <strong>{firstName}</strong>
                        <span>Minha conta</span>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header