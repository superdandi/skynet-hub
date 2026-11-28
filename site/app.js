/* SKYNET//MONITOR Switchboard - read-only status from the two live feeds. */

const FEEDS = {
  visor: 'https://superdandi.github.io/skynet-monitor-spa/data/dashboard.json',
  dossier: 'https://superdandi.github.io/skynet-monitor/data/dashboard.json',
}

const THREAT_LABELS = {
  0: 'DORMANT',
  1: 'MONITORING',
  2: 'ELEVATED',
  3: 'CRITICAL',
  4: 'JUDGMENT DAY',
}

const $ = (id) => document.getElementById(id)

function setState(which, online) {
  const el = $(which === 'visor' ? 'feed-a-state' : 'feed-b-state')
  el.textContent = `FEED ${which === 'visor' ? 'A' : 'B'}: ${online ? 'ONLINE' : 'SIGNAL LOST'}`
  el.dataset.state = online ? 'online' : 'lost'
}

function lost(which, reason) {
  setState(which, false)
  $(which === 'visor' ? 'visor-status' : 'dossier-status').textContent =
    `> SIGNAL LOST · ${reason}`
}

function shortDate(value) {
  if (!value) return 'FECHA DESCONOCIDA'
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return String(value).toUpperCase()
  return date.toLocaleDateString('es-CL', { day: '2-digit', month: 'short', timeZone: 'UTC' })
    .replace('-', ' ')
    .toUpperCase()
}

function renderVisor(data) {
  if (!data || !Array.isArray(data.incidents) || !data.threat_level) {
    throw new Error('FORMATO DESCONOCIDO')
  }
  const level = data.threat_level.level ?? 0
  const label = THREAT_LABELS[level] || 'UNKNOWN'
  const count = data.market_stats?.total_incidents ?? data.incidents.length
  const latest = shortDate(data.incidents[0]?.date)
  setState('visor', true)
  $('visor-status').textContent = `> ${label} (${level}/4) · ${count} incidentes · ${latest}`
}

function renderDossier(data) {
  if (!data || !Array.isArray(data.news) || !data.metadata) {
    throw new Error('FORMATO DESCONOCIDO')
  }
  const level = data.metadata.judgmentDay || 'N/A'
  const time = (data.lastUpdated || '').match(/(\d{2}:\d{2})\s*UTC/)
  const stamp = time ? `${time[1]} UTC` : 'SIN MARCA'
  setState('dossier', true)
  $('dossier-status').textContent =
    `> ${level} · ${data.news.length} reportes · ${stamp} · EN/ES/FR`
}

async function load(which, url, render) {
  try {
    const response = await fetch(url, { cache: 'no-store' })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    render(await response.json())
  } catch (error) {
    lost(which, error.message || 'ERROR DE RED')
  }
}

function tickClock() {
  $('clock').textContent = `${new Date().toISOString().slice(11, 19)} UTC`
}

tickClock()
setInterval(tickClock, 1000)
load('visor', FEEDS.visor, renderVisor)
load('dossier', FEEDS.dossier, renderDossier)
