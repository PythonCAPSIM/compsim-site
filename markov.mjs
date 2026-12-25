import entries from './perguntas-respostas.json' with { type: 'json' }

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ').trim()
}

const phrases = new Map()
for (const { pergunta, variacoes = [] } of entries) {
  for (const phrase of [pergunta, ...variacoes]) {
    const key = normalize(phrase)
    if (key && !phrases.has(key)) phrases.set(key, phrase)
  }
}

const start = Symbol('início')
const end = Symbol('fim')
const transitions = new Map()
for (const key of phrases.keys()) {
  const words = [start, ...key.split(' '), end]
  for (let i = 1; i < words.length; i++) {
    const context = words[i - 1]
    const next = words[i]
    if (!transitions.has(context)) transitions.set(context, { total: 0, counts: new Map() })
    const { counts } = transitions.get(context)
    counts.set(next, (counts.get(next) ?? 0) + 1)
    transitions.get(context).total++
  }
}

function continuationScore(key, prefixLength) {
  const words = [start, ...key.split(' '), end]
  let score = 0
  for (let i = prefixLength + 1; i < words.length; i++) {
    const { counts, total } = transitions.get(words[i - 1])
    score += Math.log(counts.get(words[i]) / total)
  }
  return score / (words.length - prefixLength - 1)
}

export function suggestQuestions(input) {
  const prefix = normalize(input)
  if (prefix.length < 2) return []
  const endsInWord = /[\p{L}\p{N}\p{M}]$/u.test(input)
  const matchPrefix = endsInWord ? prefix : prefix + ' '
  const prefixLength = prefix.split(' ').length - Number(endsInWord)
  return [...phrases]
    .filter(([key]) => key !== prefix && key.startsWith(matchPrefix))
    .map(([key, phrase]) => ({ phrase, score: continuationScore(key, prefixLength) }))
    .sort((a, b) => b.score - a.score || a.phrase.localeCompare(b.phrase, 'pt-BR'))
    .slice(0, 3)
    .map(({ phrase }) => phrase)
}
