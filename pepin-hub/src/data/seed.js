export const STATUSES = {
  verde:    { label: 'En curso',          color: 'green' },
  amarillo: { label: 'En riesgo',         color: 'amber' },
  rojo:     { label: 'Bloqueado',         color: 'red'   },
  azul:     { label: 'Listo para lanzar', color: 'blue'  },
  gris:     { label: 'Sin iniciar',       color: 'gray'  },
  cerrado:  { label: 'Cerrado',           color: 'gray'  },
  cancelado:{ label: 'Cancelado',         color: 'gray'  },
}

export const PRIORITIES = {
  critica: { label: 'Crítica', color: 'red'   },
  alta:    { label: 'Alta',    color: 'amber' },
  media:   { label: 'Media',   color: 'blue'  },
  baja:    { label: 'Baja',    color: 'gray'  },
}

export const ACTION_STATUSES = {
  pendiente:   { label: 'Pendiente',   color: 'gray'  },
  'en proceso':{ label: 'En proceso',  color: 'blue'  },
  bloqueada:   { label: 'Bloqueada',   color: 'red'   },
  completada:  { label: 'Completada',  color: 'green' },
  cancelada:   { label: 'Cancelada',   color: 'gray'  },
}

export const BLOCKER_STATUSES = {
  abierto:     { label: 'Abierto',      color: 'red'   },
  'en gestion':{ label: 'En gestión',   color: 'amber' },
  resuelto:    { label: 'Resuelto',     color: 'green' },
  escalado:    { label: 'Escalado',     color: 'red'   },
}

export const DECISION_STATUSES = {
  pendiente: { label: 'Pendiente',  color: 'amber' },
  aprobada:  { label: 'Aprobada',   color: 'green' },
  rechazada: { label: 'Rechazada',  color: 'red'   },
  diferida:  { label: 'Diferida',   color: 'gray'  },
}

export const AREAS = [
  'Riesgos Generales', 'Legal', 'Operaciones',
  'TI', 'Marketing', 'Negocios', 'Dirección',
]

export const PROJECT_TYPES = [
  'Nuevo producto', 'Mejora de producto existente',
  'Implementación tecnológica', 'Proyecto operativo',
  'Proyecto legal / regulatorio', 'Iniciativa estratégica',
  'Proyecto comercial', 'Transformación digital', 'Automatización',
]

export const initialProjects = [
  {
    id: 'R1', code: 'R1', name: 'Seguro de Contenido',
    description: 'Desarrollo y lanzamiento de producto de seguro de contenido para el mercado dominicano.',
    sponsor: 'Héctor', owner: 'Edwin', deadline: 'Q2',
    status: 'amarillo', priority: 'alta', risk: 'medio', progress: 35,
    blocker: 'Pendiente definición de tarifa final y validación legal',
    nextMilestone: 'Envío de paquete técnico a TI',
    execComment: 'Avanzando pero requiere decisión de tarifa urgente.',
    areas: ['Marketing', 'Negocios', 'Operaciones', 'TI'],
    created: '2025-01-15', target: '2025-06-30', type: 'Nuevo producto',
    insurance: { tarifa_def: true, tarifa_apr: false, val_legal: 'en proceso', val_tecnica: 'aprobada', reaseguro: 'no aplica', flujo_emision: false, mat_mercadeo: false },
  },
  {
    id: 'R2', code: 'R2', name: 'Seguro MotoPlus',
    description: 'Ampliación del portafolio de motocicletas con cobertura Plus especializada.',
    sponsor: 'Karla', owner: 'Karla', deadline: 'Q2',
    status: 'verde', priority: 'alta', risk: 'bajo', progress: 65,
    blocker: '', nextMilestone: 'Prueba operativa en sistema',
    execComment: 'En buen ritmo. Karla liderando bien.',
    areas: ['Marketing', 'Negocios', 'Legal', 'TI'],
    created: '2025-01-20', target: '2025-06-30', type: 'Nuevo producto',
    insurance: { tarifa_def: true, tarifa_apr: true, val_legal: 'aprobada', val_tecnica: 'aprobada', reaseguro: 'no aplica', flujo_emision: true, mat_mercadeo: false },
  },
  {
    id: 'R3', code: 'R3', name: 'Seguro de Viajes / Cáncer',
    description: 'Desarrollo dual: seguro de viajes internacionales y seguro de enfermedades graves (cáncer).',
    sponsor: 'Héctor', owner: 'Edwin', deadline: 'Q3',
    status: 'gris', priority: 'media', risk: 'medio', progress: 10,
    blocker: 'No iniciado formalmente. Pendiente priorización.',
    nextMilestone: 'Kick-off con áreas',
    execComment: 'En stand-by hasta cerrar R1 y R2.',
    areas: ['Marketing', 'Negocios', 'Operaciones', 'TI', 'Riesgos Generales'],
    created: '2025-02-01', target: '2025-09-30', type: 'Nuevo producto',
    insurance: { tarifa_def: false, tarifa_apr: false, val_legal: 'pendiente', val_tecnica: 'pendiente', reaseguro: 'pendiente', flujo_emision: false, mat_mercadeo: false },
  },
  {
    id: 'R4', code: 'R4', name: 'Seguro de Armas',
    description: 'Análisis de viabilidad y desarrollo de producto para aseguramiento de armas de fuego licenciadas.',
    sponsor: 'Orlando', owner: 'Orlando', deadline: 'Q3',
    status: 'rojo', priority: 'alta', risk: 'alto', progress: 20,
    blocker: 'Decisión pendiente: ¿procede por riesgo reputacional y legal?',
    nextMilestone: 'Decisión ejecutiva sobre viabilidad del producto',
    execComment: 'Requiere decisión ejecutiva urgente antes de continuar.',
    areas: ['Marketing', 'Negocios', 'Operaciones', 'TI'],
    created: '2025-01-25', target: '2025-09-30', type: 'Nuevo producto',
    insurance: { tarifa_def: false, tarifa_apr: false, val_legal: 'pendiente', val_tecnica: 'pendiente', reaseguro: 'pendiente', flujo_emision: false, mat_mercadeo: false },
  },
  {
    id: 'R5', code: 'R5', name: 'Fianza Digital / Canal',
    description: 'Digitalización del proceso de emisión de fianzas y habilitación de canal digital para intermediarios.',
    sponsor: 'Edwin', owner: 'Edwin', deadline: 'Q3',
    status: 'amarillo', priority: 'alta', risk: 'medio', progress: 45,
    blocker: 'Pendiente aprobación de condiciones generales de Fianza Digital',
    nextMilestone: 'Validación de condiciones legales finales',
    execComment: 'Buen avance técnico. Legal es el cuello de botella.',
    areas: ['Marketing', 'Negocios', 'Operaciones', 'TI'],
    created: '2025-01-18', target: '2025-09-30', type: 'Implementación tecnológica',
    insurance: { tarifa_def: true, tarifa_apr: false, val_legal: 'en proceso', val_tecnica: 'en proceso', reaseguro: 'no aplica', flujo_emision: false, mat_mercadeo: false },
  },
  {
    id: 'R6', code: 'R6', name: 'Seguro de Alquiler',
    description: 'Producto de seguro para propietarios de inmuebles en alquiler en la República Dominicana.',
    sponsor: 'Héctor', owner: 'Edwin', deadline: 'Q4',
    status: 'amarillo', priority: 'media', risk: 'medio', progress: 45,
    blocker: 'Pendiente validación legal e implementación final en sistema',
    nextMilestone: 'Envío del paquete final a TI',
    execComment: '45% avance. Legal y TI son los pasos críticos restantes.',
    areas: ['Marketing', 'Negocios', 'Operaciones', 'TI', 'Riesgos Generales'],
    created: '2025-02-10', target: '2025-12-31', type: 'Nuevo producto',
    insurance: { tarifa_def: true, tarifa_apr: false, val_legal: 'en proceso', val_tecnica: 'en proceso', reaseguro: 'no aplica', flujo_emision: false, mat_mercadeo: false },
  },
  {
    id: 'R7', code: 'R7', name: 'Firma Electrónica',
    description: 'Implementación de firma electrónica para pólizas, endosos y fianzas.',
    sponsor: 'Héctor', owner: 'Elkins', deadline: 'Q4',
    status: 'azul', priority: 'alta', risk: 'bajo', progress: 80,
    blocker: '', nextMilestone: 'Aprobación de proveedor final',
    execComment: 'Listo para decisión de proveedor. En buena posición.',
    areas: ['TI', 'Riesgos Generales', 'Legal'],
    created: '2025-01-10', target: '2025-12-31', type: 'Implementación tecnológica',
    insurance: { tarifa_def: false, tarifa_apr: false, val_legal: 'en proceso', val_tecnica: 'aprobada', reaseguro: 'no aplica', flujo_emision: false, mat_mercadeo: false },
  },
]

export const initialActions = [
  { id: 'A1', projectId: 'R1', title: 'Validar tarifa con actuario externo', desc: 'Enviar propuesta de tarifa para revisión y firma del actuario.', assigned: 'Héctor', area: 'Riesgos Generales', status: 'pendiente', priority: 'critica', progress: 0, due: '2025-05-15', created: '2025-04-01', comments: [] },
  { id: 'A2', projectId: 'R1', title: 'Definir condiciones generales — Contenido', desc: 'Redactar y revisar condiciones generales del producto.', assigned: 'Karla', area: 'Legal', status: 'en proceso', priority: 'alta', progress: 50, due: '2025-05-20', created: '2025-04-01', comments: [] },
  { id: 'A3', projectId: 'R1', title: 'Diseñar material de mercadeo', desc: 'Brief a Samantha para piezas de lanzamiento.', assigned: 'Samantha', area: 'Marketing', status: 'pendiente', priority: 'media', progress: 0, due: '2025-06-01', created: '2025-04-10', comments: [] },
  { id: 'A4', projectId: 'R2', title: 'Prueba operativa en sistema core', desc: 'Ejecutar prueba de emisión de póliza MotoPlus en ambiente QA.', assigned: 'Elkins', area: 'TI', status: 'en proceso', priority: 'alta', progress: 70, due: '2025-05-10', created: '2025-03-15', comments: [] },
  { id: 'A5', projectId: 'R2', title: 'Capacitación comercial MotoPlus', desc: 'Sesión de capacitación con fuerza de ventas sobre nuevo producto.', assigned: 'Karla', area: 'Negocios', status: 'pendiente', priority: 'media', progress: 0, due: '2025-05-25', created: '2025-04-05', comments: [] },
  { id: 'A6', projectId: 'R4', title: 'Presentar análisis reputacional a directivos', desc: 'Documento de análisis de riesgo reputacional y legal del producto de armas.', assigned: 'Orlando', area: 'Negocios', status: 'pendiente', priority: 'critica', progress: 30, due: '2025-05-05', created: '2025-03-20', comments: [] },
  { id: 'A7', projectId: 'R5', title: 'Aprobar condiciones generales Fianza Digital', desc: 'Revisión final con Karla y envío a directivos para aprobación.', assigned: 'Karla', area: 'Legal', status: 'bloqueada', priority: 'alta', progress: 60, due: '2025-05-12', created: '2025-03-25', comments: [] },
  { id: 'A8', projectId: 'R6', title: 'Enviar paquete técnico a TI — Alquiler', desc: 'Documentación técnica completa del producto para implementación.', assigned: 'Héctor', area: 'Riesgos Generales', status: 'pendiente', priority: 'alta', progress: 0, due: '2025-05-30', created: '2025-04-15', comments: [] },
  { id: 'A9', projectId: 'R6', title: 'Confirmar flujo operativo de emisión', desc: 'Mapear y confirmar flujo de emisión con Edwin.', assigned: 'Edwin', area: 'Operaciones', status: 'pendiente', priority: 'media', progress: 0, due: '2025-06-10', created: '2025-04-15', comments: [] },
  { id: 'A10', projectId: 'R7', title: 'Seleccionar proveedor firma electrónica', desc: 'Evaluación final de propuestas y selección de proveedor.', assigned: 'Héctor', area: 'Riesgos Generales', status: 'pendiente', priority: 'alta', progress: 80, due: '2025-05-08', created: '2025-03-10', comments: [] },
]

export const initialBlockers = [
  { id: 'B1', projectId: 'R4', actionId: 'A6', desc: 'Decisión ejecutiva pendiente sobre viabilidad del Seguro de Armas por riesgo reputacional y legal.', area: 'Dirección', responsible: 'Orlando', severity: 'critico', status: 'abierto', created: '2025-03-20', expected: '2025-05-05', comments: [] },
  { id: 'B2', projectId: 'R5', actionId: 'A7', desc: 'Condiciones generales de Fianza Digital sin aprobación. Legal pendiente de revisión final.', area: 'Legal', responsible: 'Karla', severity: 'alto', status: 'abierto', created: '2025-04-01', expected: '2025-05-12', comments: [] },
  { id: 'B3', projectId: 'R1', actionId: 'A1', desc: 'Tarifa del Seguro de Contenido sin validación actuarial. Actuario externo no ha respondido.', area: 'Riesgos Generales', responsible: 'Héctor', severity: 'alto', status: 'en gestion', created: '2025-04-10', expected: '2025-05-20', comments: [] },
]

export const initialDecisions = [
  { id: 'D1', projectId: 'R4', title: '¿Procede el Seguro de Armas?', desc: 'Determinar si el producto de seguro de armas procede considerando riesgo reputacional, legal y de mercado.', owner: 'Directivos', requested: '2025-03-20', required: '2025-05-05', status: 'pendiente', impact: 'Sin decisión, R4 no puede avanzar. Se pierde Q3 como deadline.', comments: [] },
  { id: 'D2', projectId: 'R7', title: 'Aprobación proveedor firma electrónica', desc: 'Selección y aprobación formal del proveedor de firma electrónica para pólizas, endosos y fianzas.', owner: 'Héctor / Directivos', requested: '2025-04-01', required: '2025-05-10', status: 'pendiente', impact: 'Retrasa implementación y puede impactar Q4.', comments: [] },
  { id: 'D3', projectId: 'R5', title: 'Aprobar condiciones generales Fianza Digital', desc: 'Validación y aprobación formal de las condiciones generales del producto de Fianza Digital.', owner: 'Karla / Dirección', requested: '2025-04-05', required: '2025-05-15', status: 'pendiente', impact: 'Sin aprobación, no se puede implementar el producto en sistema.', comments: [] },
]

export const initialUsers = [
  { id: 'U1', name: 'Héctor Corominas', initials: 'HC', role: 'admin', area: 'Riesgos Generales' },
  { id: 'U2', name: 'Karla García',      initials: 'KG', role: 'sponsor', area: 'Legal' },
  { id: 'U3', name: 'Edwin Martínez',    initials: 'EM', role: 'operativo', area: 'Operaciones' },
  { id: 'U4', name: 'Elkins TI',         initials: 'ET', role: 'operativo', area: 'TI' },
  { id: 'U5', name: 'Samantha Mkt',      initials: 'SM', role: 'colaborador', area: 'Marketing' },
  { id: 'U6', name: 'Orlando Negocios',  initials: 'ON', role: 'operativo', area: 'Negocios' },
]
