import React from 'react'
import { useApp } from '../hooks/useApp.jsx'
import { Avatar } from './UI.jsx'

const NAV = [
  { key: 'dashboard',  label: 'Dashboard',      icon: '▣' },
  { key: 'projects',   label: 'Proyectos / Rocas', icon: '◈', alert: true },
  { key: 'myactions',  label: 'Mis acciones',   icon: '✓' },
  { key: 'blockers',   label: 'Bloqueos',        icon: '⚠' },
  { key: 'decisions',  label: 'Decisiones',      icon: '◎' },
  { key: 'admin',      label: 'Administración',  icon: '⚙', divider: true },
]

export default function Sidebar({ page, setPage }) {
  const { overdueActions, openBlockers } = useApp()
  const alertCount = overdueActions.length + openBlockers.filter(b => b.status === 'abierto').length

  return (
    <div style={{
      width: 210, minWidth: 210, background: 'var(--bg-primary)',
      borderRight: '0.5px solid var(--border)', display: 'flex',
      flexDirection: 'column', height: '100vh', position: 'sticky', top: 0,
    }}>
      <div style={{ padding: '16px 16px 14px', borderBottom: '0.5px solid var(--border)' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>Pepín Execution Hub</div>
        <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Seguros Pepín</div>
      </div>

      <div style={{ flex: 1, paddingTop: 8 }}>
        <div style={{ fontSize: 10, color: 'var(--text-tertiary)', padding: '10px 16px 4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Principal</div>

        {NAV.map(item => {
          if (item.divider) return (
            <React.Fragment key={item.key}>
              <div style={{ fontSize: 10, color: 'var(--text-tertiary)', padding: '10px 16px 4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Config</div>
              <NavItem item={item} active={page === item.key} onClick={() => setPage(item.key)} />
            </React.Fragment>
          )
          return (
            <NavItem
              key={item.key}
              item={item}
              active={page === item.key}
              onClick={() => setPage(item.key)}
              count={item.alert ? alertCount : 0}
            />
          )
        })}
      </div>

      <UserRow />
    </div>
  )
}

function NavItem({ item, active, onClick, count }) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '8px 16px', cursor: 'pointer', fontSize: 13,
        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
        borderLeft: active ? '2px solid var(--blue)' : '2px solid transparent',
        background: active ? 'var(--bg-secondary)' : 'transparent',
        fontWeight: active ? 500 : 400,
        display: 'flex', alignItems: 'center', gap: 8,
        transition: 'all 0.1s',
      }}
    >
      <span style={{ fontSize: 14 }}>{item.icon}</span>
      <span style={{ flex: 1 }}>{item.label}</span>
      {count > 0 && (
        <span style={{ fontSize: 10, background: 'var(--red-light)', color: 'var(--red-text)', borderRadius: 8, padding: '1px 6px' }}>
          {count}
        </span>
      )}
    </div>
  )
}

function UserRow() {
  const { state } = useApp()
  const u = state.currentUser
  return (
    <div style={{ padding: '12px 16px', borderTop: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
      <Avatar initials={u.initials} size={30} />
      <div>
        <div style={{ fontSize: 12, fontWeight: 500 }}>{u.name}</div>
        <div style={{ fontSize: 10, color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{u.role}</div>
      </div>
    </div>
  )
}
