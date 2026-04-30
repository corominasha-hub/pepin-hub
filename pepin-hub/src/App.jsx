import React, { useState } from 'react'
import { AppProvider } from './hooks/useApp.jsx'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Projects from './pages/Projects.jsx'
import { MyActions, Blockers, Decisions, Admin } from './pages/OtherPages.jsx'

function AppInner() {
  const [page, setPage] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)

  function navigate(p, projId) {
    setPage(p)
    if (projId !== undefined) setSelectedProject(projId)
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar page={page} setPage={p => { setPage(p); setSelectedProject(null) }} />
      <div style={{ flex: 1, overflowY: 'auto', background: 'var(--bg-secondary)' }}>
        {page === 'dashboard' && (
          <Dashboard
            setPage={setPage}
            setSelectedProject={id => { setSelectedProject(id); setPage('projects') }}
          />
        )}
        {page === 'projects' && (
          <Projects
            selectedProject={selectedProject}
            setSelectedProject={setSelectedProject}
          />
        )}
        {page === 'myactions'  && <MyActions />}
        {page === 'blockers'   && <Blockers />}
        {page === 'decisions'  && <Decisions />}
        {page === 'admin'      && <Admin />}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
