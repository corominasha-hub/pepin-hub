# Pepín Execution Hub

Sistema interno de seguimiento de Rocas e iniciativas estratégicas — Seguros Pepín.

## Tecnología

- React 18 + Vite
- React Context para estado global
- localStorage para persistencia en el navegador
- Sin backend (fase 1 — standalone)

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

## Deploy en Vercel

1. Sube este repositorio a GitHub
2. Ve a [vercel.com](https://vercel.com) → New Project
3. Importa el repositorio
4. Vercel detecta Vite automáticamente
5. Click en Deploy

## Estructura del proyecto

```
src/
  data/seed.js          — Datos iniciales (7 Rocas, acciones, bloqueos, decisiones)
  hooks/useApp.jsx      — Estado global con Context + Reducer
  components/
    UI.jsx              — Componentes reutilizables (Badge, Card, Modal, etc.)
    Sidebar.jsx         — Navegación lateral
  pages/
    Dashboard.jsx       — Vista ejecutiva
    Projects.jsx        — Listado y ficha de proyectos
    OtherPages.jsx      — Mis acciones, Bloqueos, Decisiones, Admin
  App.jsx               — Raíz de la aplicación
```

## Módulos incluidos (MVP)

- Dashboard ejecutivo con KPIs y alertas
- Listado de proyectos con filtros
- Ficha de proyecto (resumen, acciones, bloqueos, decisiones, historial)
- Módulo de mis acciones
- Módulo de bloqueos con actualización de estado
- Módulo de decisiones
- Administración

## Datos

Los datos se persisten en `localStorage` del navegador. Para restablecer los datos iniciales, ir a Administración → Restablecer datos iniciales.

## Fases futuras

- [ ] Backend con PostgreSQL (Node.js / Laravel)
- [ ] Autenticación multiusuario
- [ ] Notificaciones por correo
- [ ] Exportación a Excel / PDF
- [ ] Integración con Microsoft Teams
- [ ] Cálculo semiautomático de avance por hitos
