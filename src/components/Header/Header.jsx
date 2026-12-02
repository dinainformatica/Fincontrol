import {
    Menu,
    Bell,
    User,
    CalendarDays
} from 'lucide-react'

import './Header.css'


function Header({ onMenuClick }) {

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
                        <User size={20} />
                    </div>

                    <div className="header-user-info">
                        <strong>Usuário</strong>
                        <span>Minha conta</span>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header