import { Wallet} from 'lucide-react'

import './Dashboard.css'

function Dashboard() {
    return (
        <section className='dashboard'>

            <div className="dashboard-heading">
                <h1>Visão geral</h1>

                <p>Acompanhe suas finanças em um só lugar.</p>
            </div>

            <div className="dashboard-welcome">
                <div className="dashboard-welcome-icon">
                    <Wallet size={32} />
                </div>

                <h2>Bem-vindo ao FinControl!</h2>

                <p>Seu controle financeiro começa aqui.</p>
            </div>
        </section>
    )
}

export default Dashboard