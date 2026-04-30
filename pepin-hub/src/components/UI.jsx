import React from 'react'
import { STATUSES, PRIORITIES, ACTION_STATUSES, BLOCKER_STATUSES, DECISION_STATUSES } from '../data/seed.js'

const COLOR_MAP = {
  green:  { bg: 'var(--green-light)',  text: 'var(--green-text)' },
  amber:  { bg: 'var(--amber-light)',  text: 'var(--amber-text)' },
  red:    { bg: 'var(--red-light)',    text: 'var(--red-text)'   },
  blue:   { bg: 'var(--blue-light)',   text: 'var(--blue-text)'  },
  gray:   { bg: 'var(--gray-light)',   text: 'var(--gray-text)'  },
}

export function Badge({ color = 'gray', label, style }) {
  const c = COLOR_MAP[color] || COLOR_MAP.gray
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 8px', borderRadius: 10,
      fontSize: 11, fontWeight: 500,
      background: c.bg, color: c.text,
      ...style,
    }}>{label}</span>
  )
}

export function StatusBadge({ status }) {
  const s = STATUSES[status] || STATUSES.gris
  return <Badge color={s.color} label={s.label} />
}
export function PriorityBadge({ priority }) {
  const p = PRIORITIES[priority] || PRIORITIES.media
  return <Badge color={p.color} label={p.label} />
}
export function ActionStatusBadge({ status }) {
  const s = ACTION_STATUSES[status] || ACTION_STATUSES.pendiente
  return <Badge color={s.color} label={s.label} />
}
export function BlockerBadge({ status }) {
  const s = BLOCKER_STATUSES[status] || BLOCKER_STATUSES.abierto
  return <Badge color={s.color} label={s.label} />
}
export function DecisionBadge({ status }) {
  const s = DECISION_STATUSES[status] || DECISION_STATUSES.pendiente
  return <Badge color={s.color} label={s.label} />
}
export function SeverityBadge({ severity }) {
  const map = { critico: 'red', alto: 'amber', medio: 'blue', bajo: 'gray' }
  const labels = { critico: 'Crítico', alto: 'Alto', medio: 'Medio', bajo: 'Bajo' }
  return <Badge color={map[severity] || 'gray'} label={labels[severity] || severity} />
}

export function RocaTag({ code }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 600, color: 'var(--blue)',
      background: 'var(--blue-light)', padding: '1px 6px',
      borderRadius: 4, marginRight: 5,
    }}>{code}</span>
  )
}

export function StatusDot({ status }) {
  const colorMap = { verde: 'var(--green)', amarillo: 'var(--amber)', rojo: 'var(--red)', azul: 'var(--blue)', gris: '#888', cerrado: '#888' }
  return (
    <span style={{
      width: 8, height: 8, borderRadius: '50%',
      background: colorMap[status] || '#888',
      display: 'inline-block', marginRight: 6, flexShrink: 0,
    }} />
  )
}

export function ProgressBar({ value, style }) {
  return (
    <div style={{ width: '100%', height: 6, background: 'var(--bg-tertiary)', borderRadius: 3, overflow: 'hidden', ...style }}>
      <div style={{ height: '100%', width: `${Math.min(value, 100)}%`, background: 'var(--blue)', borderRadius: 3, transition: 'width 0.3s' }} />
    </div>
  )
}

export function Avatar({ name, initials, size = 32 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'var(--blue-light)', color: 'var(--blue-text)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.35, fontWeight: 500, flexShrink: 0,
    }}>{initials || (name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</div>
  )
}

export function Card({ children, style, padding = '16px' }) {
  return (
    <div style={{
      background: 'var(--bg-primary)', borderRadius: 'var(--radius-lg)',
      border: '0.5px solid var(--border)', padding, boxShadow: 'var(--shadow-sm)',
      ...style,
    }}>{children}</div>
  )
}

export function SectionHeader({ title, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <span style={{ fontSize: 14, fontWeight: 500 }}>{title}</span>
      {action}
    </div>
  )
}

export function Btn({ children, variant = 'default', onClick, style, disabled }) {
  const styles = {
    default: { background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '0.5px solid var(--border-strong)' },
    primary: { background: 'var(--blue)', color: '#E6F1FB', border: '0.5px solid var(--blue)' },
    danger:  { background: 'var(--red-light)', color: 'var(--red-text)', border: '0.5px solid var(--red)' },
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '6px 14px', borderRadius: 'var(--radius-md)', fontSize: 12,
        cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 400,
        opacity: disabled ? 0.5 : 1, transition: 'opacity 0.15s',
        ...styles[variant], ...style,
      }}
    >{children}</button>
  )
}

export function FormGroup({ label, children, fullWidth }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, gridColumn: fullWidth ? '1 / -1' : undefined }}>
      <label style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{label}</label>
      {children}
    </div>
  )
}

const inputStyle = {
  fontSize: 13, padding: '7px 10px',
  borderRadius: 'var(--radius-md)',
  border: '0.5px solid var(--border-strong)',
  background: 'var(--bg-primary)', color: 'var(--text-primary)',
  width: '100%',
}
export function Input(props) { return <input style={inputStyle} {...props} /> }
export function Select({ children, ...props }) { return <select style={inputStyle} {...props}>{children}</select> }
export function Textarea(props) { return <textarea style={{ ...inputStyle, resize: 'vertical', minHeight: 70 }} {...props} /> }

export function Modal({ title, onClose, children, width = 600 }) {
  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200,
      }}
    >
      <div style={{
        background: 'var(--bg-primary)', borderRadius: 'var(--radius-lg)',
        border: '0.5px solid var(--border)', width, maxWidth: '95vw',
        maxHeight: '88vh', overflowY: 'auto', padding: 20,
        boxShadow: 'var(--shadow-md)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 500 }}>{title}</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--text-secondary)', lineHeight: 1 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', borderBottom: '0.5px solid var(--border)', marginBottom: 16 }}>
      {tabs.map(t => (
        <div
          key={t.key}
          onClick={() => onChange(t.key)}
          style={{
            padding: '8px 14px', cursor: 'pointer', fontSize: 12,
            color: active === t.key ? 'var(--text-primary)' : 'var(--text-secondary)',
            borderBottom: active === t.key ? '2px solid var(--blue)' : '2px solid transparent',
            marginBottom: -0.5, fontWeight: active === t.key ? 500 : 400,
            transition: 'all 0.15s',
          }}
        >{t.label}</div>
      ))}
    </div>
  )
}

export function DetailRow({ label, children }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '0.5px solid var(--border)', fontSize: 13 }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ textAlign: 'right' }}>{children}</span>
    </div>
  )
}

export function EmptyState({ text = 'Sin registros' }) {
  return <div style={{ color: 'var(--text-secondary)', fontSize: 13, padding: '20px 0', textAlign: 'center' }}>{text}</div>
}

export function AlertItem({ type = 'red', children }) {
  const colors = { red: ['var(--red-light)', 'var(--red)'], amber: ['var(--amber-light)', 'var(--amber)'], blue: ['var(--blue-light)', 'var(--blue)'] }
  const [bg, border] = colors[type] || colors.red
  return (
    <div style={{ background: bg, borderLeft: `3px solid ${border}`, padding: '10px 12px', borderRadius: 'var(--radius-sm)', marginBottom: 8, fontSize: 13, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      {children}
    </div>
  )
}

export function KpiCard({ label, value, color }) {
  const textColors = { green: 'var(--green)', amber: 'var(--amber)', red: 'var(--red)', blue: 'var(--blue)', default: 'var(--text-primary)' }
  return (
    <div style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', padding: '12px 14px' }}>
      <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 500, color: textColors[color] || textColors.default }}>{value}</div>
    </div>
  )
}
