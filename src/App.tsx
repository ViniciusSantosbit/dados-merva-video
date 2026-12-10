import { BarChart, LineChart } from './charts'
import logo from './assets/merva-logo.jpg'

export default function App() {
  return (
    <main className="page">
      <header className="top mono">
        <span className="brand"><img src={logo} alt="Merva" /><strong>MERVA</strong><small><span className="dot" />ANALYTICS</small></span>
        <span>N = 393 profissionais · 2026</span>
      </header>

      <section className="left">
        <h1>Qual tarefa mais <em>consome o tempo</em> da sua equipe?</h1>
        <p className="lead">
          O maior gargalo dos escritórios contábeis é o trabalho manual repetido. E a IA já faz parte da rotina
          da maioria dos profissionais.
        </p>
        <div className="kpis mono">
          <div className="kpi"><b>34%</b><span>citam excesso de retrabalho manual</span></div>
          <div className="kpi"><b>78%</b><span>usam IA no trabalho toda semana</span></div>
          <div className="kpi"><b>2%</b><span>veem a IA como ameaça</span></div>
        </div>
      </section>

      <section className="right">
        <div className="card">
          <h2><span>Maiores desafios da rotina</span><i className="mono">% dos entrevistados</i></h2>
          <BarChart />
        </div>
        <div className="card">
          <h2><span>Como o contador enxerga a IA</span><i className="mono">% dos entrevistados</i></h2>
          <LineChart />
        </div>
      </section>

      <footer className="foot mono">
        <span>Fonte: Pesquisa IOB · CFC · Fenacon (abr–mai/2026) — cfc.org.br</span>
        <span><img src={logo} alt="" />merva</span>
      </footer>
    </main>
  )
}
