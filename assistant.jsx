import React, { useEffect, useRef, useState } from 'react'
import { respond, topics } from './knowledge.mjs'
import { suggestQuestions } from './markov.mjs'
import { trackEvent } from './analytics.mjs'

const greeting = 'Olá, sou o assistente virtual da COMPSIM. Posso ajudar com simulações, treinamentos e nossos projetos.'
export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [question, setQuestion] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef(null)
  const toggle = useRef(null)
  const title = useRef(null)
  const log = useRef(null)

  useEffect(() => {
    if (open) title.current?.focus()
  }, [open])

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, open])

  function openAssistant() {
    setOpen(true)
    trackEvent('assistant_open')
  }

  function close() {
    setOpen(false)
    toggle.current?.focus()
  }

  function reset() {
    setMessages([])
    setQuestion('')
    title.current?.focus()
  }

  function ask(text, topic) {
    const input = text.trim()
    if (!input) return
    setMessages(previous => [
      ...previous,
      { role: 'user', content: input },
      { role: 'assistant', ...respond(input, topic, previous.at(-1)?.awaitingObjective) },
    ])
    setQuestion('')
  }

  const suggestions = showSuggestions ? suggestQuestions(question) : []
  const latestQuestion = messages.findLast(message => message.role === 'user')?.content
  const emailBody = latestQuestion ? 'Olá, equipe COMPSIM.\n\nMinha dúvida é:\n' + latestQuestion : 'Olá, equipe COMPSIM. Gostaria de conversar sobre um treinamento.'

  return <aside className="assistant" aria-label="Atendimento COMPSIM" onKeyDown={event => {
    if (event.key === 'Escape' && open) close()
  }}>
    <button ref={toggle} type="button" className="assistant-toggle" aria-expanded={open} aria-controls="compsim-chat" onClick={() => open ? close() : openAssistant()}>
      {open ? 'Fechar assistente' : 'Conversar com a COMPSIM'}
    </button>
    <section className="assistant-panel" id="compsim-chat" hidden={!open} aria-labelledby="chat-title">
      <div className="assistant-header">
        <div className="assistant-identity">
          <img className="assistant-avatar" src={import.meta.env.BASE_URL + 'atendente.webp'} alt="" width="40" height="40" />
          <h2 id="chat-title" ref={title} tabIndex={-1}>Assistente COMPSIM</h2>
        </div>
        <button type="button" onClick={close}>Fechar</button>
      </div>
      {messages.length > 0 && <div className="assistant-actions">
        <button type="button" onClick={reset}>Limpar conversa e voltar ao início</button>
      </div>}
      <div className="assistant-body">
        <p className="assistant-note">Respostas da base de conhecimento da COMPSIM.</p>
        <div className="assistant-log" role="log" aria-label="Mensagens" ref={log}>
          <p className="chat-message">{greeting}</p>
          {messages.map(({ role, content }, index) => <p key={index} className={'chat-message chat-message--' + role}>
            <strong>{role === 'user' ? 'Você' : 'Assistente'}</strong>{content}
          </p>)}
        </div>
        <div className="assistant-topics">
          {topics.map(([label, topic]) => <button type="button" key={label} onClick={() => ask(label, topic)}>{label}</button>)}
        </div>
        <form className="assistant-form" onSubmit={event => { event.preventDefault(); ask(question) }}>
          <label htmlFor="chat-question">Sua pergunta</label>
          <div><input ref={inputRef} id="chat-question" value={question} onChange={event => { setQuestion(event.target.value); setShowSuggestions(true) }} maxLength={700} autoComplete="off" aria-describedby="chat-privacy" />
          <button disabled={!question.trim()}>Enviar</button></div>
          {suggestions.length > 0 && <ul className="assistant-suggestions" aria-label="Sugestões de perguntas">
            {suggestions.map(suggestion => <li key={suggestion}>
              <button type="button" onClick={() => {
                trackEvent('assistant_suggestion')
                setQuestion(suggestion)
                setShowSuggestions(false)
                inputRef.current?.focus()
              }}>{suggestion}</button>
            </li>)}
          </ul>}
          <p id="chat-privacy">A busca é feita neste navegador. O link de e-mail abre um rascunho para você revisar e enviar.</p>
        </form>
        <a className="assistant-email" onClick={() => trackEvent('contact_click')} href={'mailto:suporte@compsim.com.br?subject=' + encodeURIComponent('Contato pelo site COMPSIM') + '&body=' + encodeURIComponent(emailBody)}>Falar com a equipe por e-mail</a>
      </div>
    </section>
  </aside>
}
