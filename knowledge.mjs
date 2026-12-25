import customQuestions from './perguntas-respostas.json' with { type: 'json' }

export const topics = [
  ['Conhecer as simulações', 'simulacoes'],
  ['Planejar um treinamento', 'planejamento'],
  ['Encontrar nossos projetos', 'projetos'],
]

const knowledge = {
  contato: {
    terms: ['preco', 'valor', 'custa', 'custo', 'orcamento comercial', 'cotacao', 'proposta', 'contratar', 'agenda', 'disponibilidade', 'contato', 'email', 'telefone'],
    answer: 'Para preços, propostas, datas ou dúvidas específicas, fale com a equipe da COMPSIM pelo link de e-mail abaixo. Você pode informar o objetivo do treinamento, o público e o número aproximado de participantes.',
  },
  planejamento: {
    terms: ['treinamento', 'treinar', 'gestores', 'lideres', 'lideranca', 'equipe', 'planejar vendas', 'previsao de vendas', 'planejamento', 'producao', 'orcamento'],
    answer: 'Podemos conversar sobre uma simulação alinhada ao objetivo do seu treinamento. Qual é o principal tema que você quer trabalhar com a equipe?',
  },
  simulacoes: {
    terms: ['simulacao', 'simulacoes', 'simulador', 'simuladores', 'rodada', 'rodadas', 'metodologia', 'storytelling', 'como funciona', 'sob medida'],
    answer: 'As equipes recebem um cenário empresarial, assumem papéis e tomam decisões. Depois, analisam seus efeitos nos indicadores do negócio e discutem no debrief o que fariam na próxima rodada.',
  },
  ensino: {
    terms: ['capstone', 'administracao', 'graduacao', 'universidade', 'ensino', 'alunos', 'puc', 'unifunec', 'disciplina'],
    answer: 'A COMPSIM apoia a aplicação de simuladores no ensino de gestão. Em experiências na PUC-SP e na UNIFUNEC, alunos do oitavo semestre de Administração usam o Capstone da Capsim para gerir uma empresa em equipe ao longo de várias rodadas.',
  },
  debrief: {
    terms: ['debrief', 'debriefing', 'discussao dos resultados'],
    answer: 'O debrief é a discussão após a rodada. A equipe avalia o que influenciou os resultados, explica suas escolhas e identifica o que mudaria no plano da rodada seguinte.',
  },
  projetos: {
    terms: ['projeto', 'projetos', 'capsim', 'pinnacle', 'revista', 'artigos'],
    answer: 'Na seção Nossos projetos, você encontra a Capsim Brasil, com simuladores de negócios para ensino e treinamento, e a Pinnacle Magazine, com seu acervo de artigos.',
  },
  experiencias: {
    terms: ['experiencias', 'portfolio', 'clientes', 'sonangol', 'skf', 'cba', 'acreditar', 'banco do brasil', 'integracao'],
    answer: 'A seção Nossas experiências reúne iniciativas de formação acadêmica e treinamento corporativo. Abra os cartões para conhecer os temas, que incluem avaliação financeira de projetos, sustentabilidade, visão sistêmica, custos e liderança.',
  },
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

const customAnswers = new Map(
  customQuestions.flatMap(({ pergunta, variacoes = [], resposta }) =>
    [pergunta, ...variacoes].map(phrase => [normalize(phrase), resposta])
  )
)

export function respond(question, selectedTopic, awaitingObjective = false) {
  const normalized = normalize(question)
  if (!selectedTopic && customAnswers.has(normalized)) {
    return { content: customAnswers.get(normalized) }
  }
  const text = ' ' + normalized + ' '
  const matches = terms => terms.filter(term => text.includes(' ' + term + ' '))
  const commercial = matches(knowledge.contato.terms)
  if (!selectedTopic && commercial.some(term => term !== 'custo' && term !== 'valor')) {
    return { content: knowledge.contato.answer }
  }
  if (!selectedTopic && /\b(?:quanto|qual o)\s+(?:custa|custo|valor)\b/.test(text)) {
    return { content: knowledge.contato.answer }
  }

  let topic = selectedTopic
  if (!topic) {
    let highest = 0
    for (const key of ['debrief', 'ensino', 'experiencias', 'projetos', 'simulacoes', 'planejamento']) {
      const score = matches(knowledge[key].terms).reduce((sum, term) => sum + term.split(' ').length, 0)
      if (score > highest) {
        highest = score
        topic = key
      }
    }
  }

  if (topic === 'planejamento' || (!topic && awaitingObjective)) {
    const statedObjective = matches(['planejar vendas', 'previsao de vendas', 'producao', 'orcamento', 'lideranca', 'custos']).length > 0
    if ((awaitingObjective && !selectedTopic) || statedObjective) {
      return {
        content: 'O objetivo do treinamento ajuda a escolher o cenário e os indicadores que serão discutidos no debrief. Envie esse objetivo e o número aproximado de participantes à equipe da COMPSIM pelo link de e-mail abaixo.',
      }
    }
    return { content: knowledge.planejamento.answer, awaitingObjective: true }
  }
  if (topic) return { content: knowledge[topic].answer }
  return { content: 'Não encontrei essa informação na base da COMPSIM. Você pode reformular a pergunta ou usar o link abaixo para falar com a equipe.' }
}
