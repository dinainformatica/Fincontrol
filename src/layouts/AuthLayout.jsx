import { Outlet } from 'react-router';

import {
  Wallet,
  TrendingUp,
  ShieldCheck,
  ShoppingCart,
  CheckCircle2
} from 'lucide-react';

import './AuthLayout.css';

const features = [
  {
    icon: Wallet,
    text: 'Controle suas receitas e despesas'
  },
  {
    icon: ShoppingCart,
    text: 'Organize suas compras mensais'
  },
  {
    icon: TrendingUp,
    text: 'Acompanhe sua evolução financeira'
  },
  {
    icon: ShieldCheck,
    text: 'Gerencie suas finanças pessoais'
  }
];

function AuthLayout() {
  return (
    <div className="auth-layout">

      <aside className="auth-presentation">

        <div className="auth-brand">

          <div className="auth-brand-icon">
            <Wallet size={26} />
          </div>

          <div>
            <h2>FinControl</h2>
            <span>Controle financeiro</span>
          </div>

        </div>

        <div className="auth-presentation-content">

          <span className="auth-tag">
            <CheckCircle2 size={16} />
            Seu futuro começa aqui
          </span>

          <h1>
            Seu dinheiro.
            <br />
            Suas escolhas.
            <br />
            <span>Seu controle.</span>
          </h1>

          <p>
            Organize suas contas, planeje suas compras
            e acompanhe sua vida financeira em um
            único lugar.
          </p>

          <div className="auth-features">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (
                <div
                  className="auth-feature"
                  key={feature.text}
                >

                  <div className="auth-feature-icon">
                    <Icon size={20} />
                  </div>

                  <span>{feature.text}</span>

                </div>
              );
            })}

          </div>

        </div>

        <footer className="auth-presentation-footer">
          © {new Date().getFullYear()} FinControl.
          Todos os direitos reservados.
        </footer>

      </aside>

      <main className="auth-content">
        <Outlet />
      </main>

    </div>
  );
}

export default AuthLayout;