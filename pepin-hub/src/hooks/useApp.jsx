import React, { createContext, useContext, useReducer, useEffect } from 'react'
import {
  initialProjects, initialActions, initialBlockers,
  initialDecisions, initialUsers
} from '../data/seed.js'

const AppContext = createContext(null)

const TODAY = '2025-04-30'

function loadState() {
  try {
    const saved = localStorage.getItem('pepin-hub-v1')
    if (saved) return JSON.parse(saved)
  } catch {}
  return null
}

const defaultState = {
  projects: initialProjects,
  actions: initialActions,
  blockers: initialBlockers,
  decisions: initialDecisions,
  users: initialUsers,
  log: [],
  currentUser: { id: 'U1', name: 'Héctor Corominas', initials: 'HC', role: 'admin' },
}

function reducer(state, action) {
  const ts = new Date().toLocaleString('es-DO')
  switch (action.type) {
    case 'UPDATE_PROJECT': {
      const projects = state.projects.map(p =>
        p.id === action.payload.id ? { ...p, ...action.payload.data } : p
      )
      return {
        ...state, projects,
        log: [{ id: `L${Date.now()}`, entity: 'project', entityId: action.payload.id, user: state.currentUser.name, action: action.payload.label || 'Actualización', ts }, ...state.log],
      }
    }
    case 'ADD_PROJECT': {
      const newProject = { ...action.payload, id: action.payload.code, created: TODAY, status: 'gris', progress: 0, log: [] }
      return {
        ...state,
        projects: [...state.projects, newProject],
        log: [{ id: `L${Date.now()}`, entity: 'project', entityId: newProject.id, user: state.currentUser.name, action: 'Proyecto creado', ts }, ...state.log],
      }
    }
    case 'ADD_ACTION': {
      const newAction = { ...action.payload, id: `A${Date.now()}`, created: TODAY, comments: [] }
      return {
        ...state,
        actions: [...state.actions, newAction],
        log: [{ id: `L${Date.now()}`, entity: 'action', entityId: newAction.id, user: state.currentUser.name, action: 'Acción creada', ts }, ...state.log],
      }
    }
    case 'UPDATE_ACTION': {
      const actions = state.actions.map(a =>
        a.id === action.payload.id ? { ...a, ...action.payload.data } : a
      )
      return {
        ...state, actions,
        log: [{ id: `L${Date.now()}`, entity: 'action', entityId: action.payload.id, user: state.currentUser.name, action: action.payload.label || 'Actualización acción', ts }, ...state.log],
      }
    }
    case 'ADD_BLOCKER': {
      const newBlocker = { ...action.payload, id: `B${Date.now()}`, created: TODAY, status: 'abierto', comments: [] }
      return {
        ...state,
        blockers: [...state.blockers, newBlocker],
        log: [{ id: `L${Date.now()}`, entity: 'blocker', entityId: newBlocker.id, user: state.currentUser.name, action: 'Bloqueo registrado', ts }, ...state.log],
      }
    }
    case 'UPDATE_BLOCKER': {
      const blockers = state.blockers.map(b =>
        b.id === action.payload.id ? { ...b, ...action.payload.data } : b
      )
      return { ...state, blockers }
    }
    case 'ADD_DECISION': {
      const newDecision = { ...action.payload, id: `D${Date.now()}`, requested: TODAY, status: 'pendiente', comments: [] }
      return { ...state, decisions: [...state.decisions, newDecision] }
    }
    case 'UPDATE_DECISION': {
      const decisions = state.decisions.map(d =>
        d.id === action.payload.id ? { ...d, ...action.payload.data } : d
      )
      return { ...state, decisions }
    }
    case 'RESET':
      return defaultState
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const saved = loadState()
  const [state, dispatch] = useReducer(reducer, saved || defaultState)

  useEffect(() => {
    localStorage.setItem('pepin-hub-v1', JSON.stringify(state))
  }, [state])

  const today = TODAY

  const overdueActions = state.actions.filter(a =>
    a.status !== 'completada' && a.status !== 'cancelada' && a.due < today
  )
  const openBlockers = state.blockers.filter(b => b.status === 'abierto' || b.status === 'en gestion')
  const pendingDecisions = state.decisions.filter(d => d.status === 'pendiente')

  return (
    <AppContext.Provider value={{ state, dispatch, overdueActions, openBlockers, pendingDecisions, today }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
