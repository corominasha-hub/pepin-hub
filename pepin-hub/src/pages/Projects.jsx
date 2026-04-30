import React, { useState } from 'react'
import { useApp } from '../hooks/useApp.jsx'
import { STATUSES, PRIORITIES, AREAS, PROJECT_TYPES } from '../data/seed.js'
import {
  Card, StatusBadge, PriorityBadge, RocaTag, ProgressBar, Btn,
  Modal, Tabs, FormGroup, Input, Select, Textarea, DetailRow,
  EmptyState, ActionStatusBadge, BlockerBadge, DecisionBadge,
  SeverityBadge, StatusDot,
} from '../components/UI.jsx'

export default function Projects({ selectedProject, setSelectedProject }) {
  const { state, dispatch, today } = useApp()
  const [filterStatus, setFilterStatus] = useState('todos')
  const [filterSponsor, setFilterSponsor] = useState('todos')
  const [filterQ, setFilterQ] = useState('todos')
  const [search, setSearch] = useState('')
  const [showNewProject, setShowNewProject] = useState(false)

  const sponsors = [...new Set(state.projects.map(p => p.sponsor))]

  let filtered = state.projects
  if (filterStatus !== 'todos') filtered = filtered.filter(p => p.status === filterStatus)
  if (filterSponsor !== 'todos') filtered = filtered.filter(p => p.sponsor === filterSponsor)
  if (filterQ !== 'todos') filtered = filtered.filter(p => p.deadline === filterQ)
  if (search) filtered = filtered.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.code.toLowerCase().includes(search.toLowerCase())
  )

  const selProj = selectedProject ? state.projects.find(p => p.id === selectedProject) : null

  return (
    <div style={{ padding: 24, maxWidth: 1200 }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Proyectos / Rocas</h2>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>
        {filtered.length} de {state.projects.length} proyectos
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          placeholder="Buscar proyecto..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '6px 10px', borderRadius: 8, border: '0.5px solid var(--border-strong)', fontSize: 12, width: 180, background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
        />
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ padding: '6px 8px', borderRadius: 8, border: '0.5px solid var(--border-strong)', fontSize: 12, background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
          <option value="todos">Todos los estados</option>
          {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
        <select value={filterSponsor} onChange={e => setFilterSponsor(e.target.value)} style={{ padding: '6px 8px', borderRadius: 8, border: '0.5px solid var(--border-strong)', fontSize: 12, background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
          <option value="todos">Todos los sponsors</option>
          {sponsors.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={filterQ} onChange={e => setFilterQ(e.target.value)} style={{ padding: '6px 8px', borderRadius: 8, border: '0.5px solid var(--border-strong)', fontSize: 12, background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
          <option value="todos">Todos los quarters</option>
          {['Q1','Q2','Q3','Q4'].map(q => <option key={q} value={q}>{q}</option>)}
        </select>
        <Btn variant="primary" onClick={() => setShowNewProject(true)}>+ Nuevo proyecto</Btn>
      </div>

      <Card padding="0">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['Código','Nombre','Sponsor','Deadline','Estado','Prioridad','Avance','Acciones'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '8px 14px', fontSize: 11, color: 'var(--text-secondary)', borderBottom: '0.5px solid var(--border)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const actionCount = state.actions.filter(a => a.projectId === p.id && a.status !== 'completada').length
              return (
                <tr key={p.id} onClick={() => setSelectedProject(p.id)} style={{ cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                  onMouseLeave={e => e.currentTarget.style.background = ''}
                >
                  <td style={{ padding: '10px 14px' }}><RocaTag code={p.code} /></td>
                  <td style={{ padding: '10px 14px', fontWeight: 500 }}>{p.name}</td>
                  <td style={{ padding: '10px 14px' }}>{p.sponsor}</td>
                  <td style={{ padding: '10px 14px' }}>{p.deadline}</td>
                  <td style={{ padding: '10px 14px' }}><StatusBadge status={p.status} /></td>
                  <td style={{ padding: '10px 14px' }}><PriorityBadge priority={p.priority} /></td>
                  <td style={{ padding: '10px 14px', minWidth: 110 }}>
                    <ProgressBar value={p.progress} style={{ marginBottom: 3 }} />
                    <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{p.progress}%</span>
                  </td>
                  <td style={{ padding: '10px 14px', color: 'var(--text-secondary)' }}>{actionCount} abiertas</td>
                </tr>
              )
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={8}><EmptyState text="Sin resultados para los filtros aplicados" /></td></tr>
            )}
          </tbody>
        </table>
      </Card>

      {selProj && (
        <ProjectModal
          project={selProj}
          onClose={() => setSelectedProject(null)}
          dispatch={dispatch}
          state={state}
          today={today}
        />
      )}

      {showNewProject && (
        <NewProjectModal
          onClose={() => setShowNewProject(false)}
          dispatch={dispatch}
          projectCount={state.projects.length}
        />
      )}
    </div>
  )
}

function ProjectModal({ project: proj, onClose, dispatch, state, today }) {
  const [tab, setTab] = useState('resumen')
  const [showNewAction, setShowNewAction] = useState(false)
  const [showNewBlocker, setShowNewBlocker] = useState(false)

  const projActions = state.actions.filter(a => a.projectId === proj.id)
  const projBlockers = state.blockers.filter(b => b.projectId === proj.id)
  const projDecisions = state.decisions.filter(d => d.projectId === proj.id)
  const projLog = state.log.filter(l => l.entityId === proj.id)

  const TABS = [
    { key: 'resumen', label: 'Resumen' },
    { key: 'acciones', label: `Acciones (${projActions.length})` },
    { key: 'bloqueos', label: `Bloqueos (${projBlockers.length})` },
    { key: 'decisiones', label: `Decisiones (${projDecisions.length})` },
    { key: 'historial', label: 'Historial' },
  ]

  return (
    <Modal title={<><RocaTag code={proj.code} />{proj.name}</>} onClose={onClose} width={680}>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 14 }}>{proj.description}</p>
      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      {tab === 'resumen' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <DetailRow label="Código"><RocaTag code={proj.code} /></DetailRow>
              <DetailRow label="Sponsor">{proj.sponsor}</DetailRow>
              <DetailRow label="Responsable">{proj.owner}</DetailRow>
              <DetailRow label="Deadline">{proj.deadline}</DetailRow>
              <DetailRow label="Tipo">{proj.type || '—'}</DetailRow>
              <DetailRow label="Prioridad"><PriorityBadge priority={proj.priority} /></DetailRow>
              <DetailRow label="Estado"><StatusBadge status={proj.status} /></DetailRow>
            </div>
            <div>
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Avance manual: {proj.progress}%
                </label>
                <input type="range" min={0} max={100} value={proj.progress}
                  onChange={e => dispatch({ type: 'UPDATE_PROJECT', payload: { id: proj.id, data: { progress: parseInt(e.target.value) }, label: `Avance actualizado a ${e.target.value}%` } })}
                  style={{ width: '100%' }}
                />
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Estado</label>
                <select
                  value={proj.status}
                  onChange={e => dispatch({ type: 'UPDATE_PROJECT', payload: { id: proj.id, data: { status: e.target.value }, label: `Estado → ${STATUSES[e.target.value]?.label}` } })}
                  style={{ fontSize: 12, padding: '5px 8px', borderRadius: 8, border: '0.5px solid var(--border-strong)', width: '100%', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                >
                  {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </div>
            </div>
          </div>

          {proj.blocker && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>Bloqueo principal</div>
              <div style={{ fontSize: 13, padding: 10, background: 'var(--red-light)', borderRadius: 8, color: 'var(--red-text)' }}>{proj.blocker}</div>
            </div>
          )}
          {proj.nextMilestone && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>Próximo hito</div>
              <div style={{ fontSize: 13 }}>{proj.nextMilestone}</div>
            </div>
          )}
          {proj.execComment && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>Comentario ejecutivo</div>
              <div style={{ fontSize: 13, padding: 10, background: 'var(--bg-secondary)', borderRadius: 8 }}>{proj.execComment}</div>
            </div>
          )}

          {proj.insurance && (
            <div style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>Checklist de producto de seguros</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 12 }}>
                {[
                  ['Tarifa definida', proj.insurance.tarifa_def],
                  ['Tarifa aprobada', proj.insurance.tarifa_apr],
                  ['Validación legal', proj.insurance.val_legal === 'aprobada'],
                  ['Validación técnica', proj.insurance.val_tecnica === 'aprobada'],
                  ['Flujo de emisión', proj.insurance.flujo_emision],
                  ['Material de mercadeo', proj.insurance.mat_mercadeo],
                ].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ color: val ? 'var(--green)' : 'var(--red)', fontWeight: 500 }}>{val ? '✓' : '✗'}</span>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'acciones' && (
        <div>
          <Btn variant="primary" style={{ marginBottom: 12 }} onClick={() => setShowNewAction(true)}>+ Nueva acción</Btn>
          {projActions.map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', borderBottom: '0.5px solid var(--border)' }}>
              <div
                onClick={() => dispatch({ type: 'UPDATE_ACTION', payload: { id: a.id, data: { status: a.status === 'completada' ? 'pendiente' : 'completada', progress: a.status === 'completada' ? a.progress : 100 }, label: 'Estado de acción cambiado' } })}
                style={{ width: 18, height: 18, borderRadius: '50%', border: `1.5px solid ${a.status === 'completada' ? 'var(--green)' : 'var(--border-strong)'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2, background: a.status === 'completada' ? 'var(--green)' : 'transparent', color: '#fff', fontSize: 10 }}
              >{a.status === 'completada' ? '✓' : ''}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                  <span style={{ fontWeight: 500, fontSize: 13 }}>{a.title}</span>
                  <ActionStatusBadge status={a.status} />
                  <PriorityBadge priority={a.priority} />
                  {a.due < today && a.status !== 'completada' && <span style={{ fontSize: 11, background: 'var(--red-light)', color: 'var(--red-text)', padding: '2px 6px', borderRadius: 8 }}>Vencida</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{a.assigned} · {a.area} · Vence: {a.due}</div>
                <ProgressBar value={a.progress} style={{ marginTop: 5, width: 120 }} />
              </div>
            </div>
          ))}
          {projActions.length === 0 && <EmptyState text="Sin acciones registradas" />}
        </div>
      )}

      {tab === 'bloqueos' && (
        <div>
          <Btn variant="primary" style={{ marginBottom: 12 }} onClick={() => setShowNewBlocker(true)}>+ Registrar bloqueo</Btn>
          {projBlockers.map(b => (
            <div key={b.id} style={{ padding: 12, background: 'var(--bg-secondary)', borderRadius: 8, marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <SeverityBadge severity={b.severity} />
                <BlockerBadge status={b.status} />
              </div>
              <div style={{ fontSize: 13, marginBottom: 4 }}>{b.desc}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{b.area} · Responsable: {b.responsible} · Esperado: {b.expected}</div>
            </div>
          ))}
          {projBlockers.length === 0 && <EmptyState text="Sin bloqueos en este proyecto" />}
        </div>
      )}

      {tab === 'decisiones' && (
        <div>
          {projDecisions.map(d => (
            <div key={d.id} style={{ padding: 12, background: 'var(--bg-secondary)', borderRadius: 8, marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontWeight: 500, fontSize: 13 }}>{d.title}</span>
                <DecisionBadge status={d.status} />
              </div>
              <div style={{ fontSize: 12, marginBottom: 4 }}>{d.desc}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Decide: {d.owner} · Requerida: {d.required}</div>
              <div style={{ fontSize: 12, color: 'var(--red-text)', marginTop: 4 }}>Impacto: {d.impact}</div>
            </div>
          ))}
          {projDecisions.length === 0 && <EmptyState text="Sin decisiones pendientes" />}
        </div>
      )}

      {tab === 'historial' && (
        <div>
          {projLog.map(l => (
            <div key={l.id} style={{ padding: '10px 0', borderBottom: '0.5px solid var(--border)', fontSize: 12 }}>
              <div style={{ color: 'var(--text-secondary)', marginBottom: 2 }}>{l.user} · {l.ts}</div>
              <div>{l.action}</div>
            </div>
          ))}
          {projLog.length === 0 && <EmptyState text="Sin historial registrado" />}
        </div>
      )}

      {showNewAction && (
        <NewActionModal
          projectId={proj.id}
          dispatch={dispatch}
          onClose={() => setShowNewAction(false)}
          actionCount={state.actions.length}
        />
      )}
      {showNewBlocker && (
        <NewBlockerModal
          projectId={proj.id}
          projects={state.projects}
          dispatch={dispatch}
          onClose={() => setShowNewBlocker(false)}
        />
      )}
    </Modal>
  )
}

function NewProjectModal({ onClose, dispatch, projectCount }) {
  const [form, setForm] = useState({ code: `R${projectCount + 1}`, name: '', description: '', sponsor: '', owner: '', deadline: 'Q3', priority: 'alta', type: 'Nuevo producto' })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  function save() {
    if (!form.name.trim()) return
    dispatch({ type: 'ADD_PROJECT', payload: { ...form, insurance: { tarifa_def: false, tarifa_apr: false, val_legal: 'pendiente', val_tecnica: 'pendiente', reaseguro: 'pendiente', flujo_emision: false, mat_mercadeo: false }, blocker: '', nextMilestone: '', execComment: '', areas: [], target: '', risk: 'medio' } })
    onClose()
  }

  return (
    <Modal title="Nuevo proyecto / Roca" onClose={onClose}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <FormGroup label="Código (R8, R9...)"><Input value={form.code} onChange={e => set('code', e.target.value)} /></FormGroup>
        <FormGroup label="Nombre del proyecto"><Input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nombre" /></FormGroup>
        <FormGroup label="Descripción" fullWidth><Textarea value={form.description} onChange={e => set('description', e.target.value)} placeholder="Descripción ejecutiva" /></FormGroup>
        <FormGroup label="Sponsor"><Input value={form.sponsor} onChange={e => set('sponsor', e.target.value)} placeholder="Nombre" /></FormGroup>
        <FormGroup label="Responsable operativo"><Input value={form.owner} onChange={e => set('owner', e.target.value)} placeholder="Nombre" /></FormGroup>
        <FormGroup label="Deadline">
          <Select value={form.deadline} onChange={e => set('deadline', e.target.value)}>
            {['Q1','Q2','Q3','Q4'].map(q => <option key={q} value={q}>{q}</option>)}
          </Select>
        </FormGroup>
        <FormGroup label="Prioridad">
          <Select value={form.priority} onChange={e => set('priority', e.target.value)}>
            {Object.entries(PRIORITIES).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </Select>
        </FormGroup>
        <FormGroup label="Tipo" fullWidth>
          <Select value={form.type} onChange={e => set('type', e.target.value)}>
            {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </Select>
        </FormGroup>
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <Btn onClick={onClose}>Cancelar</Btn>
        <Btn variant="primary" onClick={save}>Crear proyecto</Btn>
      </div>
    </Modal>
  )
}

function NewActionModal({ projectId, dispatch, onClose, actionCount }) {
  const [form, setForm] = useState({ title: '', desc: '', assigned: '', area: AREAS[0], status: 'pendiente', priority: 'alta', progress: 0, due: '2025-06-30', projectId })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  function save() {
    if (!form.title.trim()) return
    dispatch({ type: 'ADD_ACTION', payload: form })
    onClose()
  }

  return (
    <Modal title="Nueva acción" onClose={onClose}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <FormGroup label="Título" fullWidth><Input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Título de la acción" /></FormGroup>
        <FormGroup label="Descripción" fullWidth><Textarea value={form.desc} onChange={e => set('desc', e.target.value)} /></FormGroup>
        <FormGroup label="Responsable"><Input value={form.assigned} onChange={e => set('assigned', e.target.value)} placeholder="Nombre" /></FormGroup>
        <FormGroup label="Área">
          <Select value={form.area} onChange={e => set('area', e.target.value)}>
            {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
          </Select>
        </FormGroup>
        <FormGroup label="Fecha compromiso"><Input type="date" value={form.due} onChange={e => set('due', e.target.value)} /></FormGroup>
        <FormGroup label="Prioridad">
          <Select value={form.priority} onChange={e => set('priority', e.target.value)}>
            {Object.entries(PRIORITIES).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </Select>
        </FormGroup>
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <Btn onClick={onClose}>Cancelar</Btn>
        <Btn variant="primary" onClick={save}>Guardar acción</Btn>
      </div>
    </Modal>
  )
}

function NewBlockerModal({ projectId, projects, dispatch, onClose }) {
  const [form, setForm] = useState({ projectId, desc: '', area: AREAS[0], responsible: '', severity: 'alto', expected: '2025-06-01' })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  function save() {
    if (!form.desc.trim()) return
    dispatch({ type: 'ADD_BLOCKER', payload: form })
    onClose()
  }

  return (
    <Modal title="Registrar bloqueo" onClose={onClose}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <FormGroup label="Proyecto" fullWidth>
          <Select value={form.projectId} onChange={e => set('projectId', e.target.value)}>
            {projects.map(p => <option key={p.id} value={p.id}>{p.code} — {p.name}</option>)}
          </Select>
        </FormGroup>
        <FormGroup label="Descripción" fullWidth><Textarea value={form.desc} onChange={e => set('desc', e.target.value)} placeholder="¿Qué está bloqueando el avance?" /></FormGroup>
        <FormGroup label="Área que bloquea">
          <Select value={form.area} onChange={e => set('area', e.target.value)}>
            {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
          </Select>
        </FormGroup>
        <FormGroup label="Responsable de desbloqueo"><Input value={form.responsible} onChange={e => set('responsible', e.target.value)} /></FormGroup>
        <FormGroup label="Severidad">
          <Select value={form.severity} onChange={e => set('severity', e.target.value)}>
            {[['critico','Crítico'],['alto','Alto'],['medio','Medio'],['bajo','Bajo']].map(([k,l]) => <option key={k} value={k}>{l}</option>)}
          </Select>
        </FormGroup>
        <FormGroup label="Fecha esperada de solución"><Input type="date" value={form.expected} onChange={e => set('expected', e.target.value)} /></FormGroup>
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <Btn onClick={onClose}>Cancelar</Btn>
        <Btn variant="primary" onClick={save}>Registrar bloqueo</Btn>
      </div>
    </Modal>
  )
}
