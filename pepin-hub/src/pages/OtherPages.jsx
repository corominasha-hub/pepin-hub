import React from 'react'
import { useApp } from '../hooks/useApp.jsx'
import { BLOCKER_STATUSES, DECISION_STATUSES, AREAS } from '../data/seed.js'
import { Card, SectionHeader, RocaTag, PriorityBadge, ActionStatusBadge, BlockerBadge, DecisionBadge, SeverityBadge, ProgressBar, Btn, EmptyState, KpiCard, Avatar } from '../components/UI.jsx'

export function MyActions() {
  const { state, dispatch, today } = useApp()
  const mine = state.actions.filter(a => a.assigned === state.currentUser.name || a.assigned === 'Héctor')
  const open = mine.filter(a => a.status !== 'completada' && a.status !== 'cancelada')
  const done = mine.filter(a => a.status === 'completada')

  function complete(id) {
    dispatch({ type: 'UPDATE_ACTION', payload: { id, data: { status: 'completada', progress: 100 }, label: 'Acción marcada completada' } })
  }

  return (
    <div style={{ padding: 24, maxWidth: 900 }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Mis acciones</h2>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>Asignadas a {state.currentUser.name}</p>

      <Card style={{ marginBottom: 16 }}>
        <SectionHeader title={`Pendientes (${open.length})`} />
        {open.map(a => {
          const proj = state.projects.find(p => p.id === a.projectId)
          const overdue = a.due < today
          return (
            <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 0', borderBottom: '0.5px solid var(--border)' }}>
              <div
                onClick={() => complete(a.id)}
                style={{ width: 20, height: 20, borderRadius: '50%', border: '1.5px solid var(--border-strong)', cursor: 'pointer', flexShrink: 0, marginTop: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                  <RocaTag code={a.projectId} />
                  <span style={{ fontWeight: 500 }}>{a.title}</span>
                  {overdue && <span style={{ fontSize: 11, background: 'var(--red-light)', color: 'var(--red-text)', padding: '1px 6px', borderRadius: 8 }}>Vencida</span>}
                  <PriorityBadge priority={a.priority} />
                  <ActionStatusBadge status={a.status} />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
                  {proj?.name} · Vence: {a.due} · {a.area}
                </div>
                <div style={{ fontSize: 12, marginBottom: 6, color: 'var(--text-secondary)' }}>{a.desc}</div>
                <ProgressBar value={a.progress} style={{ width: 140, marginBottom: 8 }} />
                <Btn style={{ fontSize: 11, padding: '3px 10px' }} onClick={() => complete(a.id)}>Marcar completada</Btn>
              </div>
            </div>
          )
        })}
        {open.length === 0 && <EmptyState text="Sin acciones pendientes" />}
      </Card>

      <Card>
        <SectionHeader title={`Completadas (${done.length})`} />
        {done.map(a => (
          <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '0.5px solid var(--border)', opacity: 0.6 }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, flexShrink: 0 }}>✓</div>
            <span style={{ fontSize: 13 }}><RocaTag code={a.projectId} />{a.title}</span>
          </div>
        ))}
        {done.length === 0 && <EmptyState text="Sin acciones completadas" />}
      </Card>
    </div>
  )
}

export function Blockers() {
  const { state, dispatch } = useApp()

  function updateStatus(id, val) {
    dispatch({ type: 'UPDATE_BLOCKER', payload: { id, data: { status: val } } })
  }

  const open = state.blockers.filter(b => b.status === 'abierto').length
  const inMgmt = state.blockers.filter(b => b.status === 'en gestion').length

  return (
    <div style={{ padding: 24, maxWidth: 1100 }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Bloqueos</h2>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>
        {open} abiertos · {inMgmt} en gestión
      </p>

      <Card padding="0">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['Proyecto','Descripción','Área','Responsable','Severidad','Estado','Fecha esperada','Actualizar'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '8px 14px', fontSize: 11, color: 'var(--text-secondary)', borderBottom: '0.5px solid var(--border)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.blockers.map(b => {
              const proj = state.projects.find(p => p.id === b.projectId)
              return (
                <tr key={b.id}>
                  <td style={{ padding: '10px 14px' }}><RocaTag code={proj?.code} />{proj?.name}</td>
                  <td style={{ padding: '10px 14px', maxWidth: 220, fontSize: 12 }}>{b.desc}</td>
                  <td style={{ padding: '10px 14px' }}>{b.area}</td>
                  <td style={{ padding: '10px 14px' }}>{b.responsible}</td>
                  <td style={{ padding: '10px 14px' }}><SeverityBadge severity={b.severity} /></td>
                  <td style={{ padding: '10px 14px' }}><BlockerBadge status={b.status} /></td>
                  <td style={{ padding: '10px 14px' }}>{b.expected}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <select
                      value={b.status}
                      onChange={e => updateStatus(b.id, e.target.value)}
                      style={{ fontSize: 11, padding: '4px 6px', borderRadius: 6, border: '0.5px solid var(--border-strong)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                    >
                      {Object.entries(BLOCKER_STATUSES).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
                    </select>
                  </td>
                </tr>
              )
            })}
            {state.blockers.length === 0 && <tr><td colSpan={8}><EmptyState text="Sin bloqueos registrados" /></td></tr>}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function Decisions() {
  const { state, dispatch } = useApp()

  function updateStatus(id, val) {
    dispatch({ type: 'UPDATE_DECISION', payload: { id, data: { status: val } } })
  }

  const pending = state.decisions.filter(d => d.status === 'pendiente').length

  return (
    <div style={{ padding: 24, maxWidth: 1100 }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Decisiones pendientes</h2>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>
        {pending} decisiones esperando respuesta
      </p>

      <Card padding="0">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['Proyecto','Tema','Quién decide','Requerida para','Estado','Impacto si no decide','Actualizar'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '8px 14px', fontSize: 11, color: 'var(--text-secondary)', borderBottom: '0.5px solid var(--border)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.decisions.map(d => {
              const proj = state.projects.find(p => p.id === d.projectId)
              return (
                <tr key={d.id}>
                  <td style={{ padding: '10px 14px' }}><RocaTag code={proj?.code} />{proj?.name}</td>
                  <td style={{ padding: '10px 14px', fontWeight: 500 }}>{d.title}</td>
                  <td style={{ padding: '10px 14px' }}>{d.owner}</td>
                  <td style={{ padding: '10px 14px' }}>{d.required}</td>
                  <td style={{ padding: '10px 14px' }}><DecisionBadge status={d.status} /></td>
                  <td style={{ padding: '10px 14px', fontSize: 12, color: 'var(--red-text)', maxWidth: 200 }}>{d.impact}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <select
                      value={d.status}
                      onChange={e => updateStatus(d.id, e.target.value)}
                      style={{ fontSize: 11, padding: '4px 6px', borderRadius: 6, border: '0.5px solid var(--border-strong)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                    >
                      {Object.entries(DECISION_STATUSES).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
                    </select>
                  </td>
                </tr>
              )
            })}
            {state.decisions.length === 0 && <tr><td colSpan={7}><EmptyState text="Sin decisiones registradas" /></td></tr>}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

export function Admin() {
  const { state, dispatch } = useApp()

  return (
    <div style={{ padding: 24, maxWidth: 900 }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Administración</h2>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>Configuración del sistema</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px,1fr))', gap: 12, marginBottom: 20 }}>
        <KpiCard label="Proyectos" value={state.projects.length} />
        <KpiCard label="Acciones totales" value={state.actions.length} />
        <KpiCard label="Bloqueos" value={state.blockers.length} />
        <KpiCard label="Decisiones" value={state.decisions.length} />
        <KpiCard label="Entradas de historial" value={state.log.length} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <SectionHeader title="Usuarios del sistema" />
          {state.users.map(u => (
            <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '0.5px solid var(--border)' }}>
              <Avatar initials={u.initials} size={32} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{u.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{u.role} · {u.area}</div>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <SectionHeader title="Áreas registradas" />
          {AREAS.map(a => (
            <div key={a} style={{ padding: '8px 0', borderBottom: '0.5px solid var(--border)', fontSize: 13 }}>{a}</div>
          ))}
        </Card>
      </div>

      <Card>
        <SectionHeader title="Acciones de mantenimiento" />
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn variant="danger" onClick={() => { if(window.confirm('¿Restablecer datos iniciales? Se perderán todos los cambios.')) dispatch({ type: 'RESET' }) }}>
            Restablecer datos iniciales
          </Btn>
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8 }}>
          Los datos se guardan automáticamente en el navegador (localStorage).
        </p>
      </Card>
    </div>
  )
}
