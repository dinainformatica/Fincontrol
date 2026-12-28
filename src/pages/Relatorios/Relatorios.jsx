import { useState} from 'react'

import {
  ChartNoAxesCombined,
  ChartPie,
  Table2,
  RefreshCcw,
  AlertCircle,
  LoaderCircle,
  Inbox
} from 'lucide-react';

import ReportPeriodFilter from '../../components/ReportPeriodFilter/ReportPeriodFilter';

import { useReports } from '../../hooks/useReports';

import ReportSummary from '../../components/ReportSummary/ReportSummary';

import ReportFinancialChart  from '../../components/ReportFinancialChart/ReportFinancialChart';

import {
  getReportPeriod
} from '../../utils/reports'

import './Relatorios.css';



function Relatorios() {

  const [period, setPeriod] = useState(
    () => getReportPeriod()
  );

  const [reportMode, setReportMode] = useState(
    'expected'
  )

  const {
    summary,
    monthlyData,
    loading,
    error,
    reload,
    isEmpty
  } = useReports(period)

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

        <button
          type='button'
          className='reports-refresh-button'
          onClick={reload}
          disabled={loading}
        >
          <RefreshCcw size={17} className={loading ? 'reports-spin' : ''} />

          {loading ? 'Atualizando...' : 'Atualizar'}
        </button>
      </header>

      {/* Filtro de período */}
      <ReportPeriodFilter
        period={period}
        onApply={setPeriod}
      />

      {/* Estados dos relatórios */}
      {loading ? (
        <div className="reports-state" role='status'>

          <LoaderCircle
            size={36}
            className='reports-spin reports-state-loader'
          />

          <h3>Carregando relatórios</h3>

          <p>Consultando os lançamentos do período selecionado.</p>

        </div>
      ) : error ? (
        <div className='reports-state reports-state-error' role='alert'>
          <AlertCircle size={36} />

          <h3>Não foi possível carregar os relatórios</h3>

          <p>
            {error}
          </p>

          <button
            type='button'
            className='reports-refresh-button'
            onClick={reload}
          >
            <RefreshCcw size={16} />
            Tentar novamente
          </button>

        </div>

      ) : isEmpty ? (

        <div className="reports-state">

          <Inbox size={36} />

          <h3>Nenhum lançamento encontrado</h3>

          <p>Selecione outro período para visualizar seus dados financeiros.</p>

        </div>
      ) : (
        <>
          {/* Indicadores financeiros */}
          <ReportSummary
            summary={summary}
            mode={reportMode}
            onModeChange={setReportMode}
          />

          {/* Evolução financeira */}
          <ReportFinancialChart
            monthlyData={monthlyData}
            mode={reportMode}
          />
          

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
        </>
      )}
    </section>
  );
}

export default Relatorios;