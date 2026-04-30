import React from 'react'
import { useApp } from '../hooks/useApp.jsx'
import { STATUSES } from '../data/seed.js'
import { KpiCard, Card, SectionHeader, StatusDot, RocaTag, AlertItem, ProgressBar, Btn, StatusBadge } from '../components/UI.jsx'

export default function Dashboard({ setPage, setSelectedProject }) {
  const { state, overdueActions, openBlockers, pendingDecisions } = useApp()
  const { projects } = state

  const byStatus = s => projects.filter(p => p.status === s).length
  const avgProgress = Math.round(projects.reduce((a, p) => a + p.progress, 0) / projects.length)

  function openProject(id) {
    setSelectedProject(id)
    setPage('projects')
  }

  return (
    <div style={{ padding: 24, maxWidth: 1200 }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Dashboard ejecutivo</h2>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>Portafolio de Rocas estratégicas — Seguros Pepín</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginBottom: 20 }}>
        <KpiCard label="Total proyectos" value={projects.length} />
        <KpiCard label="En curso" value={byStatus('verde')} color="green" />
        <KpiCard label="En riesgo" value={byStatus('amarillo')} color="amber" />
        <KpiCard label="Bloqueados" value={byStatus('rojo')} color="red" />
        <KpiCard label="Listos lanzar" value={byStatus('azul')} color="blue" />
        <KpiCard label="Avance promedio" value={`${avgProgress}%`} />
        <KpiCard label="Acciones vencidas" value={overdueActions.length} color={overdueActions.length > 0 ? 'red' : 'default'} />
        <KpiCard label="Bloqueos abiertos" value={openBlockers.length} color={openBlockers.length > 0 ? 'amber' : 'default'} />
        <KpiCard label="Decisiones pend." value={pendingDecisions.length} color={pendingDecisions.length > 0 ? 'amber' : 'default'} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <SectionHeader title="Alertas activas" />
          {openBlockers.filter(b => b.status === 'abierto').map(b => {
            const proj = projects.find(p => p.id === b.projectId)
            return (
              <AlertItem key={b.id} type="red">
                <span>⛔</span>
                <div>
                  <strong>Bloqueo crítico</strong> — {b.desc.slice(0, 70)}...{' '}
                  <RocaTag code={proj?.code} />
                </div>
              </AlertItem>
            )
          })}
          {pendingDecisions.map(d => {
            const proj = projects.find(p => p.id === d.projectId)
            return (
              <AlertItem key={d.id} type="amber">
                <span>◎</span>
                <div>
                  <strong>Decisión pendiente</strong> — {d.title}{' '}
                  <RocaTag code={proj?.code} />
                </div>
              </AlertItem>
            )
          })}
          {overdueActions.slice(0, 3).map(a => (
            <AlertItem key={a.id} type="blue">
              <span>⚑</span>
              <div><strong>Acción vencida</strong> — {a.title} <RocaTag code={a.projectId} /></div>
            </AlertItem>
          ))}
          {openBlockers.length === 0 && pendingDecisions.length === 0 && overdueActions.length === 0 && (
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, padding: '12px 0', textAlign: 'center' }}>Sin alertas activas</div>
          )}
        </Card>

        <Card>
          <SectionHeader title="Estado del portafolio" />
          {['verde', 'amarillo', 'rojo', 'azul', 'gris'].map(s => {
            const cnt = byStatus(s)
            const pct = Math.round(cnt / projects.length * 100)
            return (
              <div key={s} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <StatusDot status={s} />{STATUSES[s].label}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>{cnt} proyecto{cnt !== 1 ? 's' : ''}</span>
                </div>
                <ProgressBar value={pct} />
              </div>
            )
          })}
        </Card>
      </div>

      <Card padding="0">
        <div style={{ padding: '14px 16px' }}>
          <SectionHeader
            title="Resumen del portafolio"
            action={<Btn onClick={() => setPage('projects')}>Ver todos →</Btn>}
          />
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['Proyecto', 'Sponsor', 'Deadline', 'Estado', 'Avance'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '6px 16px', fontSize: 11, color: 'var(--text-secondary)', borderBottom: '0.5px solid var(--border)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} onClick={() => openProject(p.id)} style={{ cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                onMouseLeave={e => e.currentTarget.style.background = ''}
              >
                <td style={{ padding: '10px 16px' }}><RocaTag code={p.code} />{p.name}</td>
                <td style={{ padding: '10px 16px' }}>{p.sponsor}</td>
                <td style={{ padding: '10px 16px' }}>{p.deadline}</td>
                <td style={{ padding: '10px 16px' }}><StatusBadge status={p.status} /></td>
                <td style={{ padding: '10px 16px', minWidth: 120 }}>
                  <ProgressBar value={p.progress} style={{ marginBottom: 3 }} />
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{p.progress}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
