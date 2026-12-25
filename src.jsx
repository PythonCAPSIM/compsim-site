import React, { useId, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import Assistant from './assistant.jsx'
import LegalDocuments from './legal.jsx'
import AnalyticsConsent from './AnalyticsConsent.jsx'
import { trackEvent } from './analytics.mjs'

const sections = [
  ['solucoes', 'Soluções'],
  ['metodologia', 'Metodologia'],
  ['experiencias', 'Experiências'],
  ['projetos', 'Projetos'],
  ['contato', 'Contato'],
]

const solutions = [
  ['Simulações sob medida', 'Cenários, personagens e indicadores construídos a partir dos desafios e objetivos de aprendizagem de cada cliente.'],
  ['Treinamento corporativo', 'Equipes e lideranças praticam decisões que envolvem diferentes áreas da empresa e analisam seus efeitos sobre a operação e os resultados do negócio.'],
  ['Simulação no ensino', 'Alunos aplicam conceitos de estratégia, marketing, operações e finanças na gestão de uma mesma empresa simulada, em atividades alinhadas aos objetivos do curso.'],
]

const steps = [
  ['Entender o cenário', 'As equipes recebem um contexto empresarial, assumem papéis e avaliam as informações disponíveis.'],
  ['Tomar decisões', 'Os participantes escolhem como agir e acompanham os efeitos de suas escolhas nos indicadores e nas relações com as partes interessadas.'],
  ['Analisar os resultados', 'No debrief, as equipes discutem o que influenciou o desempenho e como aplicar o aprendizado ao seu próprio contexto.'],
]

const capstoneDescription = 'Alunos do oitavo semestre de Administração de Empresas utilizam o simulador Capstone da Capsim para gerir uma empresa em equipe. Ao longo das rodadas, tomam decisões em estratégia, marketing, operações e finanças, analisam os resultados e ajustam o plano para a rodada seguinte.'

const experiences = [
  ['Acreditar FIDC', 'Disciplina final do MBA', 'Atividade de encerramento que integra os conteúdos do MBA em uma simulação de gestão, com decisões empresariais e análise dos resultados.'],
  ['Sonangol Óleo e Gás', 'Avaliação financeira de projetos', 'Treinamento voltado à análise da viabilidade financeira de projetos no setor de óleo e gás, considerando fluxos de caixa, riscos e cenários.'],
  ['Sonangol Petróleo', 'Projeto de sustentabilidade', 'Atividade sobre a integração da sustentabilidade às decisões de gestão, considerando impactos ambientais, sociais e econômicos.'],
  ['SKF', 'Projeto de visão sistêmica', 'Experiência de aprendizagem voltada a compreender como decisões de uma área afetam outras equipes, processos e resultados da empresa.'],
  ['CBA', 'Avaliação de custos', 'Treinamento voltado à análise da estrutura de custos e ao uso dessas informações para avaliar alternativas e apoiar decisões gerenciais.'],
  ['Integração Escola de Negócios', 'Participação no programa de formação de líderes', 'Participação em um programa de desenvolvimento de líderes, com foco na prática da tomada de decisão e na reflexão sobre o papel da liderança.'],
  ['PUC-SP', 'Curso de Graduação em Administração', capstoneDescription],
  ['UNIFUNEC', 'Curso de Administração', capstoneDescription],
  ['Banco do Brasil', 'Histórias que Transformam', 'Desenvolvimento de líderes que integram pessoas. O treinamento conecta os líderes provocando reflexões e aprendizado que geram impactos e criação de valor.'],
]

const experienceLogos = {
  'PUC-SP': 'puc.webp',
  UNIFUNEC: 'unifunec.webp',
  'Banco do Brasil': 'bb.webp',
  'Acreditar FIDC': 'acreditar.webp',
  'Integração Escola de Negócios': 'integracao.webp',
  'Sonangol Óleo e Gás': 'sonangol.webp',
  'Sonangol Petróleo': 'sonangol.webp',
  SKF: 'skf.webp',
  CBA: 'cba.webp',
}

function ExperienceCard({ organization, project, description }) {
  const [flipped, setFlipped] = useState(false)
  const descriptionId = useId()
  const logo = experienceLogos[organization]

  return <li>
    <button
      type="button"
      className="experience-card"
      aria-label={organization + ' — ' + project}
      aria-expanded={flipped}
      aria-controls={descriptionId}
      aria-describedby={flipped ? descriptionId : undefined}
      onClick={() => setFlipped(!flipped)}
    >
      <span className={'experience-inner' + (flipped ? ' is-flipped' : '')}>
        <span className="experience-face experience-front" aria-hidden={flipped}>
          {logo && <img className={'experience-logo experience-logo--' + logo.replace('.webp', '')} src={import.meta.env.BASE_URL + 'logos/' + logo} alt="" width="92" height="26" loading="lazy" />}
          <span className="experience-organization">{organization}</span>
          <strong>{project}</strong>
          <span className="experience-action">Ver detalhes</span>
        </span>
        <span className="experience-face experience-back" aria-hidden={!flipped}>
          <span className="experience-organization">{organization}</span>
          <span id={descriptionId}>{description}</span>
          <span className="experience-action">Voltar</span>
        </span>
      </span>
    </button>
  </li>
}

function Items({ items }) {
  return <ul className="items">{items.map(([title, description]) => (
    <li key={title}><h3>{title}</h3><p>{description}</p></li>
  ))}</ul>
}

function App() {
  return (
    <>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <header id="inicio">
        <div className="wrap header">
          <a className="brand" href="#inicio" aria-label="COMPSIM Treinamento, início">
            <img src={import.meta.env.BASE_URL + 'compsim-logo.png'} alt="COMPSIM Treinamento · Capsim Affiliate" width="1536" height="1024" />
          </a>
          <nav aria-label="Navegação principal">
            {sections.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="wrap hero" aria-labelledby="titulo">
          <h1 id="titulo">Simulações empresariais para desenvolver quem toma decisões</h1>
          <div>
            <p>A COMPSIM cria experiências de aprendizagem em que equipes assumem papéis, enfrentam desafios de gestão e analisam as consequências de suas decisões.</p>
            <a className="button" href="#contato" onClick={() => trackEvent('contact_click')}>Conversar sobre um treinamento</a>
          </div>
        </section>

        <section className="band" id="solucoes">
          <div className="wrap split">
            <h2>Soluções</h2>
            <Items items={solutions} />
          </div>
        </section>

        <section className="wrap split" id="metodologia">
          <div><h2>Metodologia</h2><p>O storytelling dá contexto às decisões. A análise dos resultados conecta a simulação à prática.</p></div>
          <div>
            <Items items={steps} />
            <div className="round-example">
              <h3>Como funciona uma rodada de simulação</h3>
              <p>A equipe prevê aumento nas vendas e precisa decidir quanto produzir. Se produzir demais, pode terminar a rodada com estoque e menos caixa. Se produzir de menos, pode perder vendas.</p>
              <p>No debrief, a equipe compara a previsão com a demanda observada e explica o que mudaria no plano da próxima rodada.</p>
            </div>
          </div>
        </section>

        <section className="wrap experiences" id="experiencias" aria-labelledby="experiencias-titulo">
          <h2 id="experiencias-titulo">Nossas experiências</h2>
          <ul className="experience-grid">
            {experiences.map(([organization, project, description]) => (
              <ExperienceCard key={organization} organization={organization} project={project} description={description} />
            ))}
          </ul>
        </section>

        <section className="band" id="projetos">
          <div className="wrap split">
            <h2>Nossos projetos</h2>
            <ul className="items">
              <li>
                <h3><a href="https://www.capsim.com.br/" onClick={() => trackEvent('project_click')}>Capsim Brasil</a></h3>
                <p>Simuladores de negócios Capsim para ensino e treinamento.</p>
              </li>
              <li><h3><a href="https://www.pinnaclemagazine.com.br/" onClick={() => trackEvent('project_click')}>Pinnacle Magazine</a></h3><p>Revista digital com acervo de artigos.</p></li>
            </ul>
          </div>
        </section>

        <section className="wrap split" id="contato">
          <h2>Contato</h2>
          <address>
            <p>Conte-nos sobre sua equipe, turma ou programa de formação.</p>
            <a href="mailto:suporte@compsim.com.br" onClick={() => trackEvent('contact_click')}>suporte@compsim.com.br</a>
            <a href="tel:+5511991611969" onClick={() => trackEvent('contact_click')}>+55 (11) 99161-1969</a>
          </address>
        </section>
      </main>

      <footer>
        <div className="wrap footer">
          <div>COMPSIM Treinamento Ltda.<br />CNPJ 10.613.397/0001-40</div>
          <LegalDocuments />
          <AnalyticsConsent />
        </div>
      </footer>
      <Assistant />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
