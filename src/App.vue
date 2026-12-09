<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { profile, does, receipt, receiptTotal, techAI, tech, about, projects, path } from './content.js'

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

// tema
const dark = ref(false)
onMounted(() => {
  const saved = localStorage.getItem('theme')
  dark.value = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.classList.toggle('dark', dark.value)
})
function toggleTheme() {
  dark.value = !dark.value
  document.documentElement.classList.toggle('dark', dark.value)
  localStorage.setItem('theme', dark.value ? 'dark' : 'light')
}

// intro con palabras resaltadas: *así*
const introParts = profile.intro.split(/(\*[^*]+\*)/).filter(Boolean)
  .map(t => (t.startsWith('*') ? { text: t.slice(1, -1), mark: true } : { text: t }))

// el ticket se imprime línea a línea
const printed = ref(reduced ? receipt.length + 2 : 0)
let printTimer
onMounted(() => {
  if (reduced) return
  printTimer = setInterval(() => {
    printed.value++
    if (printed.value > receipt.length + 1) clearInterval(printTimer)
  }, 380)
})

// aparecer al hacer scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
  })
}, { threshold: 0.25 })
const vReveal = { mounted: el => { el.classList.add('reveal'); io.observe(el) } }

// los pasos del RAG se iluminan en bucle
const ragStep = ref(0)
let ragTimer
onMounted(() => {
  if (!reduced) ragTimer = setInterval(() => (ragStep.value = (ragStep.value + 1) % 5), 1300)
})

onBeforeUnmount(() => { clearInterval(printTimer); clearInterval(ragTimer); io.disconnect() })

// tarjetas de proyecto: se abre una a la vez
const open = ref(null)
async function toggle(id) {
  open.value = open.value === id ? null : id
  if (!open.value) return
  await nextTick()
  document.getElementById('p-' + id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}
const hasVisual = id => ['voz', 'pagos', 'rag'].includes(id)

const bars = Array.from({ length: 36 }, (_, i) => 0.2 + 0.8 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.37)))

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2500)
  } catch {
    location.href = 'mailto:' + profile.email
  }
}
const year = new Date().getFullYear()
</script>

<template>
  <header class="top">
    <a href="#" class="logo">M<span>.</span></a>
    <nav>
      <a href="#proyectos">Proyectos</a>
      <a href="#sobre-mi">Sobre mí</a>
      <a href="#contacto">Contacto</a>
      <button @click="toggleTheme" :aria-label="dark ? 'Tema claro' : 'Tema oscuro'">{{ dark ? '☀' : '☾' }}</button>
    </nav>
  </header>

  <main>
    <!-- INICIO -->
    <section class="hero">
      <div class="hero-text">
        <p class="hello">Hola, soy</p>
        <h1>
          {{ profile.name }}
          <svg class="scribble" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 15 C 60 5, 110 22, 160 12 S 250 4, 297 14" />
          </svg>
        </h1>
        <p class="role">{{ profile.role }}<br>{{ profile.location }}</p>
        <p class="lead">
          <template v-for="(p, i) in introParts" :key="i">
            <mark v-if="p.mark" :style="{ '--d': 0.9 + i * 0.12 + 's' }">{{ p.text }}</mark><template v-else>{{ p.text }}</template>
          </template>
        </p>
        <ul class="does">
          <li v-for="(d, i) in does" :key="d" :style="{ '--i': i }">{{ d }}</li>
        </ul>
        <p class="tech"><span class="ai">{{ techAI.join(' · ') }}</span><br>{{ tech.join(' · ') }}</p>
        <p class="links">
          <a class="btn" :href="profile.cv" download>Descargar CV</a>
          <a :href="profile.github" target="_blank">GitHub</a>
          <a :href="profile.linkedin" target="_blank">LinkedIn</a>
        </p>
      </div>

      <div class="receipt-wrap">
        <div class="receipt" aria-label="Resumen de mi perfil en forma de ticket">
          <p class="r-head">MERLINA · CV<br><small>Barcelona · {{ year }}</small></p>
          <p class="r-rule">- - - - - - - - - - - - - - - -</p>
          <p v-for="(r, i) in receipt" :key="r.item" class="r-line" :class="{ on: printed > i }">
            <span>{{ r.item }}</span><span class="dots"></span><span>{{ r.value }}</span>
          </p>
          <p class="r-rule" :class="{ on: printed > receipt.length }">- - - - - - - - - - - - - - - -</p>
          <p class="r-line total" :class="{ on: printed > receipt.length }">
            <span>TOTAL</span><span class="dots"></span><span>{{ receiptTotal }}</span>
          </p>
          <span class="stamp big" :class="{ on: printed > receipt.length + 1 }">Cuadra ✓</span>
        </div>
        <p class="hand">mi CV, en formato ticket ;)</p>
      </div>
    </section>


    <!-- PROYECTOS -->
    <section id="proyectos">
      <h2 v-reveal>Proyectos <span class="hand">pulsa uno para ver más</span></h2>

      <div class="cards">
        <article v-for="(c, idx) in projects" :key="c.id" :id="'p-' + c.id" class="card" :class="{ open: open === c.id }" v-reveal>
          <div class="card-head" @click="toggle(c.id)">
            <p class="card-top">
              <span class="folio">Nº {{ String(idx + 1).padStart(3, '0') }}</span>
              <span class="stamp" :class="{ wip: c.status !== 'En producción' }">{{ c.status }}</span>
            </p>
            <p class="tag">{{ c.tag }}</p>
            <h3>{{ c.name }}</h3>
            <p class="summary">{{ c.summary }}</p>
            <p class="stack">{{ c.stack }}</p>
            <button class="more" :aria-expanded="open === c.id">{{ open === c.id ? 'Cerrar −' : 'Ver más +' }}</button>
          </div>

          <div v-if="open === c.id" class="card-body">
            <div class="sheet-grid" :class="{ solo: !hasVisual(c.id) }">
              <div>
                <ul>
                  <li v-for="p in c.points" :key="p">{{ p }}</li>
                </ul>
                <p v-if="c.link" class="stack"><a :href="c.link" target="_blank">Ver el código</a></p>
              </div>

              <!-- voz -->
              <div v-if="c.id === 'voz'" class="visual voice" aria-hidden="true">
                <div class="wave"><span v-for="(b, i) in bars" :key="i" :style="{ '--h': b, '--d': (i % 6) * 0.1 + 's' }"></span></div>
                <p class="big-num">~2.600</p>
                <p class="small">llamadas al mes</p>
                <div class="flow"><span>Llamada</span><i></i><span>API interna</span></div>
                <div class="flow"><span>Interesado</span><i></i><span>BD + Witei</span></div>
              </div>

              <!-- pagos -->
              <div v-else-if="c.id === 'pagos'" class="visual">
                <pre class="xml"><code>&lt;GrpHdr&gt;
  &lt;NbOfTxs&gt;3&lt;/NbOfTxs&gt;
  &lt;CtrlSum&gt;1450.50&lt;/CtrlSum&gt; <b class="chk" style="--i:0">✓ suma</b>
&lt;/GrpHdr&gt;
&lt;PmtInf&gt;
  &lt;Id&gt;ES12ZZZB12345678&lt;/Id&gt; <b class="chk" style="--i:1">✓ NIF</b>
  &lt;DrctDbtTxInf&gt;…        <b class="chk" style="--i:2">✓ orden</b>
&lt;/PmtInf&gt;</code></pre>
                <p class="note">pain.008 inventado, solo para ilustrar</p>
                <div class="flow"><span>Holded</span><i></i><span>App interna</span></div>
                <div class="flow"><span>MySQL</span><i class="both"></i><span>MongoDB</span></div>
              </div>

              <!-- rag -->
              <div v-else-if="c.id === 'rag'" class="visual">
                <ol class="steps">
                  <li v-for="(s, i) in c.pipeline" :key="s" :class="{ on: ragStep === i }">{{ s }}</li>
                </ol>
                <div class="eval">
                  <p class="small">MRR en mi set de evaluación</p>
                  <div v-for="r in c.eval" :key="r.label" class="eval-row">
                    <span>{{ r.label }}</span>
                    <span class="bar"><span :style="{ '--w': r.value * 100 / 0.55 + '%' }"></span></span>
                    <b>{{ r.value.toFixed(2).replace('.', ',') }}</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- SOBRE MÍ -->
    <section id="sobre-mi">
      <h2 v-reveal>Sobre mí</h2>
      <div class="about-grid">
        <div v-reveal>
          <p v-for="t in about" :key="t">{{ t }}</p>
        </div>
        <ol class="path" v-reveal>
          <li v-for="(s, i) in path" :key="s.title" :style="{ '--i': i }">
            <span class="when">{{ s.when }}</span>
            <strong>{{ s.title }}</strong>
            <span class="place">{{ s.place }}</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- CONTACTO -->
    <section id="contacto" class="contact" v-reveal>
      <h2>¿Hablamos?</h2>
      <p>Busco un puesto full stack en un equipo que construya productos con IA: LLMs, RAG, agentes. Si crees que encajo, escríbeme.</p>
      <p class="links">
        <button class="btn" @click="copyEmail">Copiar email</button>
        <a :href="profile.linkedin" target="_blank">LinkedIn</a>
        <a :href="profile.github" target="_blank">GitHub</a>
        <span class="stamp copied" :class="{ on: copied }">Copiado</span>
      </p>
      <p class="mail">{{ profile.email }}</p>
    </section>
  </main>

  <footer>{{ profile.name }} · {{ profile.location }}, {{ year }}</footer>
</template>
