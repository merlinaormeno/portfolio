
export const profile = {
  name: 'Merlina',
  role: 'Desarrolladora full stack',
  location: 'Barcelona',
  // Lo que va entre *asteriscos* se resalta con animación.
  intro: 'Trabajo con *Vue, Node y TypeScript* en una empresa del sector inmobiliario. Hago desde pantallas hasta *pagos SEPA*, y últimamente también IA: un *agente de voz* que atiende llamadas y un asistente con *RAG* que estoy terminando.', 
  email: 'merlina.ormeno@gmail.com', 
  github: 'https://github.com/MerlinaDowgaluk', 
  linkedin: 'https://www.linkedin.com/in/merlina-ormeno', 
  cv: './Merlina_Ormeno_CV.pdf'
}

// El "ticket" del inicio: se imprime línea a línea.
export const receipt = [
  { item: 'Contable (Argentina)', value: '✓' },
  { item: 'Vue · Node · TypeScript', value: '✓' },
  { item: 'Pagos SEPA + Holded', value: '✓' },
  { item: 'Agente de voz', value: '~2.600/mes' },
  { item: 'RAG (MRR)', value: '0,34 → 0,47' }
]
export const receiptTotal = 'Full stack + IA'

// Cinta que se desplaza debajo del inicio.
export const ticker = ['Vue', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'Redis', 'ZeroMQ', 'Python', 'FastAPI', 'Claude API', 'Vapi', 'Qdrant', 'SEPA', 'Holded', 'Open banking', 'Docker', 'AWS']

export const about = [
  'Estudié contabilidad y trabajé de contable en Argentina antes de dedicarme a programar. Me sigue sirviendo: entiendo qué es un mayor, una remesa o un recibo pendiente, y eso me ahorra muchas idas y vueltas con administración.',
  'Ahora estoy en Barcelona. En el trabajo hago un poco de todo: frontend en Vue, workers en Node, integraciones con bancos y con Holded, y mantenimiento de servidores cuando toca.',
  'Con la IA intento ser práctica. Antes de cambiar de modelo o de prompt, preparo unos cuantos casos de prueba y miro si de verdad mejora.'
]

export const cases = [
  {
    id: 'voz',
    status: 'En producción',
    name: 'Agente de voz',
    summary: 'Hecho con Vapi. Atiende por teléfono, sin una persona detrás, unas 2.600 llamadas al mes, y no solo conversa: consulta y guarda datos en los sistemas de la empresa.',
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
    id: 'pagos',
    status: 'En producción',
    name: 'Pagos y contabilidad',
    summary: 'La parte de la plataforma que tiene que ver con dinero: remesas, revisión de rentas, liquidaciones y contabilidad.',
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
    id: 'rag',
    status: 'En desarrollo',
    name: 'Asistente legal con RAG',
    summary: 'Un proyecto personal: preguntas sobre documentación legal, con la respuesta citando de qué fragmento sale.',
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
  }
]

export const projects = [
  {
    name: 'App para el equipo comercial',
    summary: 'Hecha en Adalo, con endpoints en Express que sacan visitas, viviendas y contactos de Redis y MongoDB.',
    stack: 'Adalo, Express, Redis, MongoDB'
  },
  {
    name: 'Integraciones',
    summary: 'Un CRM inmobiliario (con paginación y límites de llamadas), webhooks de WhatsApp y un scraper con Puppeteer para un portal sin API.',
    stack: 'Node.js, TypeScript, Puppeteer'
  },
  {
    name: 'Esta web',
    summary: 'Vue 3 y Vite, sin librerías de componentes.',
    stack: 'Vue 3, Vite, CSS'
  }
]

export const skills = [
  { group: 'Lo que más uso', items: 'Vue (2 y 3), TypeScript, Node.js, Express, MySQL, MongoDB, Redis' },
  { group: 'También', items: 'Python, FastAPI, ZeroMQ, PHP, Vuetify, Adalo, Docker, AWS (EC2, S3)' },
  { group: 'IA', items: 'Claude API, RAG, Qdrant, embeddings, evaluación con MRR, agentes de voz (Vapi)' },
  { group: 'Finanzas e integraciones', items: 'SEPA, open banking, Holded, Pipedrive, Zendesk, WhatsApp API' }
]

export const path = [
  { when: 'Antes', title: 'Contable', place: 'Argentina' },
  { when: 'Después', title: 'Desarrolladora full stack', place: 'Barcelona' },
  { when: 'Ahora', title: 'Full stack + IA aplicada', place: 'Barcelona' }
]
