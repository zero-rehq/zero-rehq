import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ArrowUpRight, ArrowLeft, Printer, ArrowRight } from 'lucide-react'
import '@/portfolio.css'
import '@/experience.css'

export const Route = createFileRoute('/experiencia')({ component: Experience })

function Experience() {
  const [view, setView] = useState<'story' | 'summary'>('story')
  const [chapter, setChapter] = useState(0)
  const current = chapters[chapter]
  useEffect(() => {
    document.documentElement.lang = 'es'
    document.title = 'Experiencia · Bruno Murua'
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'De coordinar equipos a diseñar sistemas conectados. La trayectoria de Bruno Murua en Keonex, FarmaConnect y 4Geeks Academy.')
  }, [])
  return (
    <div className="bm-site bm-experience">
      <a className="ex-skip" href="#experience-main">Saltar al contenido</a>
      <div className="bm-topbar"><header className="bm-header bm-wrap" id="inicio"><a className="bm-brand" href="/"><span aria-hidden="true">b/m</span><span className="bm-brand-name">Bruno Murua</span></a><nav className="bm-tabs" aria-label="Navegación principal"><a className="bm-tab" href="/">Portfolio</a><a className="bm-tab" href="/experiencia" aria-current="page">Experiencia</a></nav><div className="bm-header-actions"><a className="bm-contact-link" href="#contacto">Hablemos <ArrowUpRight size={16} aria-hidden="true" /><svg className="ex-circle" viewBox="0 0 170 62" aria-hidden="true"><path d="M158 19C125-8 14 1 7 31S130 72 160 41C178 21 145 4 120 5" /></svg></a></div></header></div>
      <main id="experience-main" className="ex-wrap">
        <section className="ex-intro" aria-labelledby="experience-title">
          <div>
            <h1 id="experience-title">Antes del código, estaban los turnos.</h1>
            <p className="ex-lead">Trabajé en restauración mientras estudiaba desarrollo. Después fui profesor ayudante y, desde 2024, desarrollo software en Keonex y FarmaConnect. Aquí cuento un poco de ese recorrido y algunos problemas que he resuelto.</p>
          </div>
          <figure className="ex-collage"><img src="/media/career-collage-transparent.webp" width="1400" height="933" alt="Ilustración de un recorrido entre organización de equipos, aprendizaje y sistemas conectados" fetchPriority="high" /><figcaption>Equipos, clases y software.</figcaption></figure><span className="bm-page" aria-hidden="true">p. 06</span>
        </section>
        <div className="ex-reading"><button className="ex-print" type="button" onClick={() => window.print()}><Printer size={17} aria-hidden="true" /> Guardar CV en PDF</button></div><div className="ex-view bm-language" role="group" aria-label="Cómo quieres leer mi experiencia">
          <button type="button" aria-pressed={view === 'story'} onClick={() => setView('story')}>La historia</button>
          <button type="button" aria-pressed={view === 'summary'} onClick={() => setView('summary')}>En un minuto</button>
        </div>
        <div className="ex-story" hidden={view !== 'story'}>
          <section className="ex-stage" id="recorrido" aria-label="Cuaderno de experiencia"><div className="ex-stage-inner"><p className="ex-stage-note">Mi recorrido</p><div className="ex-chapter-tabs" role="group" aria-label="Etapas de mi trayectoria">{chapters.map((item, index) => <button key={item.year} type="button" aria-pressed={chapter === index} aria-controls="career-page" onClick={() => setChapter(index)}><span>{item.year}</span><span>{item.label}</span></button>)}</div><article className="bm-notebook ex-book" id="career-page" aria-labelledby="chapter-title"><div className="ex-book-copy" aria-live="polite" aria-atomic="true"><p className="ex-meta">{current.company}<br />{current.period}</p><h2 id="chapter-title">{current.title}</h2>{current.text.map(text => <p key={text}>{text}</p>)}</div><div className="ex-book-art"><img src={current.image} width="1400" height="933" alt="" /><p className="ex-hand-note">{current.note}</p></div><div className="ex-book-bottom"><span>Capítulo {chapter + 1} de {chapters.length}</span><div><button type="button" aria-label="Capítulo anterior" disabled={chapter === 0} onClick={() => setChapter(chapter - 1)}><ArrowLeft size={21} /></button><button type="button" aria-label="Capítulo siguiente" disabled={chapter === chapters.length - 1} onClick={() => setChapter(chapter + 1)}><ArrowRight size={21} /></button></div></div></article></div></section><section className="ex-product" id="producto" aria-labelledby="product-title">
            <div className="ex-section-heading"><p>Keonex y FarmaConnect · desde julio de 2024</p><h2 id="product-title">Dos cosas que he mejorado.</h2>
              <p>FarmaConnect y Keonex forman parte del mismo producto conectado. Trabajo en ambos: desde los datos que llegan del ERP de una farmacia hasta el contenido que aparece en sus etiquetas electrónicas.</p>
            </div>

            <article className="ex-case ex-render-case">
              <figure className="ex-pipeline"><img src="/media/label-pipeline-transparent.webp" width="1400" height="933" loading="lazy" alt="Esquema conceptual: documento de entrada, cola de trabajos y etiqueta electrónica" /><figcaption>XML, cola de trabajos y etiqueta.</figcaption></figure>
              <div><h3>Una etiqueta que tardaba diez segundos.</h3><p>Generar la imagen de una etiqueta llevaba unos diez segundos y consumía mucha CPU. Escribí un motor de XML a SVG y moví el procesamiento a workers con Redis y BullMQ.</p><p>El tiempo bajó a unos 200 ms por etiqueta. La API podía aceptar la petición sin quedarse esperando a que terminara el renderizado.</p></div>
              <figure className="ex-measure"><figcaption>Tiempo aproximado por etiqueta</figcaption><div><span>Antes <strong>10 s</strong></span><span>Después <strong>200 ms</strong></span></div><p>Motor XML → SVG · API y workers</p></figure>
            </article>
            <article className="ex-case">
              <div><h3>El ERP escribía demasiado en la base de datos.</h3><p>La ingesta del ERP llegaba a unas 200.000 operaciones de base de datos por minuto. Agrupé las escrituras en lotes y usé upserts para insertar o actualizar los registros.</p><p>Quedó en unas 800–1.000 operaciones por minuto. También revisé consultas e índices y trabajé en los bloqueos entre operaciones.</p></div>
              <figure className="ex-measure"><figcaption>Operaciones aproximadas de base de datos por minuto</figcaption><div><span>Antes <strong>200.000</strong></span><span>Después <strong>800–1.000</strong></span></div><p>Batching · procesamiento bulk · upserts</p></figure>
            </article>
            <article className="ex-reliability"><h3>También había actualizaciones que llegaban tarde.</h3><p>Si una tarea antigua se ejecutaba después de una nueva, podía dejar el dispositivo con un estado desactualizado. Trabajé en descartar esas tareas, controlar duplicados y reintentar los fallos sin repetir sus efectos.</p></article>
          </section>
          </div>
        <section className={`ex-summary${view !== 'summary' ? ' ex-summary-hidden' : ''}`} aria-labelledby="summary-title">
          <h2 id="summary-title">La trayectoria, en un minuto.</h2>
          <p>Bruno Murua · Barcelona · Software Architect / Full Stack Software Engineer</p>
          <dl>
            <div><dt>Keonex · julio 2024–actualidad</dt><dd>Software Engineer; Software Architect desde septiembre de 2026. Backend, renderizado XML a SVG, workers y comunicación con antenas y etiquetas electrónicas. Renderizado: aproximadamente 10 s a 200 ms por etiqueta.</dd></div>
            <div><dt>FarmaConnect · julio 2024–actualidad</dt><dd>Full Stack Developer. Plataforma cloud e integración de ERP de farmacia. Ingesta: aproximadamente 200.000 a 800–1.000 operaciones de base de datos por minuto. Rol concurrente con Keonex en el mismo ecosistema.</dd></div>
            <div><dt>4Geeks Academy · octubre 2023–julio 2024</dt><dd>Full Stack Teacher Assistant. Revisión de proyectos y tests, debugging y acompañamiento de alumnos con React, Python/Flask, SQL y APIs.</dd></div>
            <div><dt>AmRest / KFC · 2020–2023</dt><dd>Progresión en operaciones hasta Assistant Manager. Coordinación de turnos, contratación, formación e inventario.</dd></div>
            <div><dt>Formación</dt><dd>DAM, Institut Provençana (2021–2023). Bootcamp Full Stack, 4Geeks Academy (2023).</dd></div>
            <div><dt>Tecnologías con las que trabajo</dt><dd>TypeScript, Node.js, Express, React, React Native, PostgreSQL, MongoDB, MySQL/MariaDB, Redis, BullMQ, Kafka, MQTT, Socket.IO, Docker, Linux, Nginx, Traefik, Vitest y Grafana.</dd></div>
            <div><dt>Idiomas</dt><dd>Español nativo. Inglés intermedio, con uso habitual en documentación y comunicación técnica.</dd></div>
          </dl>
          <p className="ex-print-contact">zero-rehq.dev · hola@zero-rehq.dev · linkedin.com/in/bruno-murua · github.com/zero-rehq</p>
        </section>
        <footer className="ex-contact bm-contact" id="contacto"><div><h2>Si quieres saber más, hablamos.</h2><p>Puedes escribirme por correo o encontrarme en LinkedIn.</p></div><a href="mailto:hola@zero-rehq.dev?subject=Hablemos%20de%20una%20oportunidad">Escríbeme <ArrowUpRight size={20} aria-hidden="true" /></a><a href="https://www.linkedin.com/in/bruno-murua" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a></footer>
        <a className="ex-return" href="/"><ArrowLeft size={16} aria-hidden="true" /> Volver al portfolio</a>
      </main>
    </div>
  )
}
const chapters = [
  {
    year: '2020', period: '2020–2023', company: 'AmRest / KFC', label: 'KFC',
    title: 'Trabajaba en KFC mientras estudiaba.',
    text: ['Pasé por varios puestos hasta llegar a Assistant Manager. Me encargaba de horarios, turnos, inventario y de incorporar a nuevas personas al equipo.', 'Entre 2021 y 2023 estudié Desarrollo de Aplicaciones Multiplataforma en el Institut Provençana. Durante un tiempo, los estudios y el trabajo en restauración fueron en paralelo.'],
    note: 'Trabajo y estudios, a la vez.', image: '/media/career-collage-transparent.webp',
  },
  {
    year: '2023', period: 'Octubre 2023–julio 2024', company: '4Geeks Academy', label: 'Formación',
    title: 'Después del bootcamp, me quedé como ayudante.',
    text: ['Completé el bootcamp de 4Geeks en 2023 y me incorporé al equipo como Teacher Assistant. Ayudaba a alumnos que estaban construyendo sus primeras aplicaciones con React, Python, Flask y SQL.', 'Revisaba sus proyectos y tests, les acompañaba cuando algo fallaba y comentábamos cómo organizar el código. Era una forma de seguir aprendiendo mientras ayudaba a otros.'],
    note: 'React, Flask, SQL y muchas preguntas.', image: '/media/career-collage-transparent.webp',
  },
  {
    year: '2024', period: 'Desde julio de 2024', company: 'Keonex + FarmaConnect', label: 'Desarrollo',
    title: 'Empecé a trabajar con software para farmacias.',
    text: ['En FarmaConnect desarrollo la plataforma cloud y las integraciones con ERP. En Keonex trabajo con el renderizado, las colas y la comunicación con antenas y etiquetas electrónicas.', 'Son dos partes del mismo ecosistema y trabajo en ambas desde 2024. Cuando una actualización falla, puede tocar revisar el dato de entrada, un servicio, la cola o la conexión con el dispositivo.'],
    note: 'Del ERP a la etiqueta.', image: '/media/label-pipeline-transparent.webp',
  },
  {
    year: '2026', period: 'Desde septiembre de 2026', company: 'Software Architect · Keonex', label: 'Keonex',
    title: 'Ahora también decido cómo encajan las piezas.',
    text: ['En septiembre de 2026 pasé a Software Architect. Además de programar e investigar fallos en producción, trabajo en los límites entre servicios y en cómo se comunican.', 'Reviso las decisiones con la carga real y el equipo que tendrá que mantenerlas en mente. Eso incluye valorar alternativas más sencillas cuando la infraestructura añade más trabajo del que resuelve.'],
    note: 'Sigo programando.', image: '/media/label-pipeline-transparent.webp',
  },
]
