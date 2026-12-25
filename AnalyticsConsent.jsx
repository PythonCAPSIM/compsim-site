import React, { useEffect, useState } from 'react'
import { applyPreference, readPreference, savePreference, supportsAnalytics } from './analytics.mjs'

export default function AnalyticsConsent() {
  const [preference, setPreference] = useState(readPreference)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    applyPreference(preference)
  }, [preference])

  if (!supportsAnalytics()) return null

  function choose(value) {
    savePreference(value)
    setPreference(value)
    setEditing(false)
  }

  return <div className="analytics-settings">
    <button type="button" className="analytics-preferences" aria-expanded={!preference || editing} aria-controls="analytics-choice"
      onClick={() => setEditing(!editing)}>
      Preferências de privacidade
    </button>
    <section id="analytics-choice" className="analytics-choice" aria-label="Medição de visitas" hidden={Boolean(preference) && !editing}>
      <p>Com sua autorização, usamos o Google Analytics para medir visitas e interações com o site.</p>
      <div className="analytics-actions">
        <button type="button" onClick={() => choose('declined')}>Recusar</button>
        <button type="button" onClick={() => choose('accepted')}>Aceitar</button>
      </div>
    </section>
  </div>
}
