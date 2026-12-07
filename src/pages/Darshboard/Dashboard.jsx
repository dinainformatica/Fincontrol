import { Wallet} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

import './Dashboard.css'

function Dashboard() {
     const { user } = useAuth();

     const hour = new Date().getHours();

     let greeting = '';

     if(hour <  12) {
        greeting = 'Bom dia';
     } else if (hour < 18) {
        greeting = 'Boa tarde';
     } else {
        greeting = 'Boa noite'
     }

        const firsName = user?.user_metadata?.full_name?.trim().split(/\s+/)[0] || 'Usuário';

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

                <h2>{greeting}, {firsName}! 👋</h2>

                <p>Seu controle financeiro começa aqui.</p>
            </div>
        </section>
    )
}

export default Dashboard