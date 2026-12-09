
export const profile = {
  name: 'Merlina',
  role: 'Full Stack Developer · IA aplicada (LLMs, RAG, agentes de voz)',
  location: 'Barcelona',
  // Lo que va entre *asteriscos* se resalta con animación.
  intro: 'Soy desarrolladora full stack especializada en *IA aplicada*. Construyo aplicaciones completas, del frontend a la base de datos, y les añado inteligencia artificial donde de verdad ahorra trabajo.',
  email: 'merlina.ormeno@gmail.com', 
  github: 'https://github.com/merlinaormeno', 
  linkedin: 'https://www.linkedin.com/in/merlina-ormeno', 
  cv: './Merlina_Ormeno_CV.pdf'
}

// El "ticket" del inicio: se imprime línea a línea.
export const receipt = [
  { item: 'Agente de voz', value: '~2.600/mes' },
  { item: 'RAG (MRR)', value: '0,34 → 0,47' },
  { item: 'Vue · Node · TypeScript', value: '✓' },
  { item: 'Pagos SEPA + Holded', value: '✓' },
  { item: 'Contable (Argentina)', value: '✓' }
]
// Lo que hago, en general (debajo de la presentación).
export const does = ['Aplicaciones web full stack', 'Sistemas RAG', 'Agentes de voz con IA', 'APIs e integraciones', 'Bases de datos', 'Automatización de procesos']

export const receiptTotal = 'Full stack + IA'

// Tecnologías: línea gris en el inicio. Las aplicaciones integradas (Holded, Witei...) van en cada proyecto.
// Primero lo de IA. Claude API se añade cuando esté probada en el RAG.
export const techAI = ['LLMs', 'RAG', 'Embeddings', 'Búsqueda híbrida', 'Function calling', 'Prompt engineering', 'Evaluación (MRR)', 'Vapi', 'Qdrant']
export const tech = ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Vue', 'React', 'Vuetify', 'Node.js', 'Express', 'FastAPI', 'ZeroMQ', 'MySQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'Git']

export const about = [
  'Estudié contabilidad y trabajé de contable en Argentina antes de dedicarme a programar. Me sigue sirviendo: entiendo qué es un mayor, una remesa o un recibo pendiente, y eso me ahorra muchas idas y vueltas con administración.',
  'Ahora estoy en Barcelona. Trabajo en todo el ciclo de una aplicación, de principio a fin: frontend, backend, bases de datos, integraciones y despliegue.',
  'Con la IA intento ser práctica. Antes de cambiar de modelo o de prompt, preparo unos cuantos casos de prueba y miro si de verdad mejora.'
]

// Proyectos: cada uno es una tarjeta; al pulsarla se abre con el detalle (points).
export const projects = [
  {
    id: 'voz',
    tag: 'IA',
    status: 'En producción',
    name: 'Agente de voz',
    summary: 'Hecho con Vapi. Atiende por teléfono unas 2.600 llamadas al mes, consulta los inmuebles y guarda a los interesados en el CRM.',
    points: [
      'Antes estas llamadas las atendía el equipo de incidencias, y eso retrasaba otras tareas que sí tienen que hacerse a mano. Hoy el agente atiende el 99 % de las llamadas y el equipo puede dedicarse a esas tareas.',
      'Conectado a la API interna: durante la llamada busca información de los inmuebles y responde con datos reales.',
      'Cuando alguien está interesado, guarda sus datos en la base de datos interna y en Witei, el CRM, para que el equipo comercial lo tenga al momento.',
      'Antes de elegir el LLM comparé varios en latencia, coste y calidad de respuesta.',
      'Lo voy ajustando escuchando grabaciones reales y corrigiendo los casos en los que se equivoca.'
    ],
    stack: 'Vapi, LLM, Node.js, TypeScript, API interna, Witei',
    link: ''
  },
  {
    id: 'rag',
    tag: 'IA',
    status: 'En desarrollo',
    name: 'Asistente legal con RAG',
    summary: 'Proyecto personal: responde dudas legales sobre alquileres citando el artículo del que sale.',
    points: [
      'La búsqueda combina vectores (Qdrant) y palabras clave, y junta los resultados con Reciprocal Rank Fusion.',
      'Lo evalúo con MRR sobre un conjunto de preguntas propio. Con la búsqueda híbrida pasé de 0,34 a 0,47.',
      'Me falta probar la generación con la API de Claude y desplegarlo.'
    ],
    stack: 'Python, FastAPI, Qdrant, Claude API',
    eval: [
      { label: 'Solo semántica', value: 0.34 },
      { label: 'Híbrida + RRF', value: 0.47 }
    ],
    pipeline: ['Pregunta', 'Búsqueda vectorial + palabras clave', 'Fusión (RRF)', 'Claude', 'Respuesta con cita'],
    link: ''
  },
  {
    id: 'pagos',
    tag: 'Backend · Finanzas',
    status: 'En producción',
    name: 'Pagos y contabilidad',
    summary: 'Remesas SEPA, revisión de rentas, liquidaciones y la contabilidad de Holded dentro de la app.',
    points: [
      'Rehíce el generador de ficheros SEPA (pain.008 y pain.001). Varios bancos los rechazaban por el redondeo de la suma de control, el formato del NIF/CIF o el orden de las etiquetas del XML.',
      'Conecté la contabilidad de Holded con la aplicación interna. Antes los mayores de inquilinos y propietarios solo los veía administración; ahora los ve toda la empresa al momento, y se pueden cruzar con los recibos pendientes de pago para encontrar descuadres.',
      'Workers en TypeScript con ZeroMQ que revisan las rentas por IPC (índice de precios) y mantienen las liquidaciones iguales en MySQL y MongoDB.',
      'Las devoluciones bancarias llegan por un proveedor de open banking. Para un banco no estaba disponible y lo resolví con su soporte técnico.'
    ],
    stack: 'TypeScript, Node.js, Vue, ZeroMQ, MySQL, MongoDB, API de Holded',
    link: ''
  },
  {
    id: 'visitas',
    tag: 'Automatización',
    status: 'En producción',
    name: 'Gestión automatizada de visitas',
    summary: 'Flujos automáticos por WhatsApp, hechos con Landbot, para contactar con los interesados, gestionar sus solicitudes y agendar visitas a pisos.',
    points: [
      'Flujos conversacionales en Landbot sobre la API de WhatsApp.',
      'Webhooks que conectan esas conversaciones con la aplicación interna.',
      'Las solicitudes y las visitas quedan registradas sin que nadie del equipo tenga que coordinarlas a mano.'
    ],
    stack: 'Landbot, WhatsApp Cloud API, webhooks, Node.js',
    link: ''
  },
  {
    id: 'migracion',
    tag: 'Bases de datos',
    status: 'En producción',
    name: 'Migración de SQL a MongoDB',
    summary: 'Paso de la aplicación interna de MySQL a MongoDB, con los datos coherentes en las dos bases mientras conviven.',
    points: [
      'Workers que sincronizan las liquidaciones entre MySQL y MongoDB durante la transición.',
      'Detección y limpieza de duplicados e inconsistencias de datos.'
    ],
    stack: 'MySQL, MongoDB, Node.js, TypeScript, ZeroMQ',
    link: ''
  },
  {
    id: 'frontend',
    tag: 'Frontend',
    status: 'En producción',
    name: 'Frontend de la aplicación interna',
    summary: 'Las pantallas que usa toda la empresa para gestionar inmuebles, inquilinos, propietarios y contabilidad.',
    points: [
      'Desarrollo en Vue (2 y 3) con Vuetify.',
      'Vistas de los mayores contables de Holded en tiempo real, cruzados con los recibos pendientes de pago.'
    ],
    stack: 'Vue 2 y 3, Vuetify, TypeScript',
    link: ''
  },
  {
    id: 'comercial',
    tag: 'App móvil',
    status: 'En producción',
    name: 'App para el equipo comercial',
    summary: 'Hecha en Adalo, con endpoints propios en Express.',
    points: [
      'Los endpoints sacan visitas, viviendas y contactos de Redis y MongoDB.'
    ],
    stack: 'Adalo, Express, Redis, MongoDB',
    link: ''
  },
  {
    id: 'integraciones',
    tag: 'APIs',
    status: 'En producción',
    name: 'Integraciones',
    summary: 'Conexiones con servicios externos que no siempre lo ponen fácil.',
    points: [
      'Un CRM inmobiliario, respetando su paginación y sus límites de llamadas.',
      'Pipedrive y Zendesk.',
      'Un scraper con Puppeteer para un portal que no tiene API.'
    ],
    stack: 'Node.js, TypeScript, Puppeteer',
    link: ''
  }
]

export const path = [
  { when: 'Antes', title: 'Contable', place: 'Argentina' },
  { when: 'Después', title: 'Desarrolladora full stack', place: 'Barcelona' },
  { when: 'Ahora', title: 'Full stack + IA aplicada', place: 'Barcelona' }
]
