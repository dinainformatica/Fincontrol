import { 
  CalendarDays,
  ChartNoAxesCombined,
  ChartColumn,
  ChartPie,
  Table2 
} from 'lucide-react';

import './Relatorios.css';



function Relatorios() {
  return (
    <section className="reports">

      {/* Cabeçalho */}
      <header className="reports-header">

        <div className="reports-heading">

          <h1>Relatórios financeiros</h1>

          <p>
            Analise a evolução das suas receitas e despesas ao longo do tempo.
          </p>
        </div>
      </header>

      {/* Filtro de período */}
      <section className="reports-panel">

        <div className="reports-panel-header">

          <div className="reports-panel-icon">
            <CalendarDays size={22} />
          </div>

          <div>
            <h2>Período de análise</h2>

            <p>
              Selecione o intervalo desejado.
            </p>
          </div>
        </div>

        <div className="reports-placeholder reports-placeholder-compact">

          <p>
            Filtro de período em desenvolvimento.
          </p>
        </div>
      </section>

      {/* Indicadores financeiros */}
      <div className="reports-summary">
        {[
          'Total de receitas',
          'Total de despesas',
          'Saldo do período',
          'Taxa de economia'
        ].map((title) => (
          <article key={title} className="reports-summary-card">

            <span>
              {title}
            </span>

            <strong>
              -
            </strong>

            <small>Aguardando dados</small>
          </article>
        ))}
      </div>

       {/* Evolução financeira */}
       <section className="reports-panel">

        <div className="reports-panel-header">

          <div className="reports-panel-icon">
            <ChartColumn size={22} />
          </div>

          <div>
            <h2>Evolução financeira</h2>

            <p>Comparativo mensal de receitas e despesas.</p>
          </div>
        </div>

        <div className="reports-placeholder">
          <ChartColumn size={40} />

          <p>
            Gráfico de evolução financeira
          </p>
        </div>
       </section>

       {/* Gráficos secundários */}
       <div className="reports-charts">

        <section className="reports-panel">
          <div className="reports-panel-header">
            <div className="reports-panel-icon">
              <ChartNoAxesCombined size={22} />
            </div>

            <div>
              <h2>Evolução do saldo</h2>

              <p>Acompanhe seu resultado financeiro.</p>
            </div>
          </div>

          <div className="reports-placeholder">
            <ChartNoAxesCombined size={40} />

            <p>Gráfico de evolução do saldo</p>
          </div>
        </section>

        <section className="reports-panel">
          <div className="reports-panel-header">

            <div className="reports-panel-icon">

              <ChartPie size={22} />
            </div>

            <div>
              <h2>Despesas por categoria</h2>

              <p>Distribuição dos gastos do período.</p>
            </div>
          </div>

          <div className="reports-placeholder">
            <ChartPie size={40} />

            <p>Gráfico de despesas por categoria</p>
          </div>
        </section>
       </div>

       {/* Resumo mensal */}

       <section className="reports-panel">
        <div className="reports-panel-header">
          <div className="reports-panel-icon">
            <Table2 size={22} />
          </div>

          <div>
            <h2>
              Resumo mensal
            </h2>

            <p>Detalhamento dos resultados de cada mês</p>
          </div>
        </div>

        <div className="reports-placeholder reports-placeholder-compact">
          <p>Tabela de resultados mensais.</p>
        </div>
       </section>
    </section>
  );
}

export default Relatorios;