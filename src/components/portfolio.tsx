import { ArrowDown, ArrowUpRight, MoveHorizontal, X } from 'lucide-react'
import '../portfolio.css'
import { useEffect, useRef, useState } from 'react'
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent,
} from 'react'
import { copy, Locale } from './portfolio-copy'
import { usePortfolioMotion } from '@/hooks/use-portfolio-motion'
import { useActiveSection } from '@/hooks/use-active-section'

const languages: [Locale, string][] = [
  ['es', 'Español'],
  ['ca', 'Català'],
  ['en', 'English'],
]

const studies = [
  { name: 'Atelier', slug: 'atelier' },
  { name: 'Línea', slug: 'linea' },
  { name: 'Arista', slug: 'arista' },
  { name: 'Vermut Lola', slug: 'vermut' },
  { name: 'Fisio Gràcia', slug: 'fisio' },
  { name: 'Nua Ceràmica', slug: 'ceramica' },
]

const tabs = ['proyectos', 'servicios', 'sobre-mi']
// Sections that light up each notebook tab.
const tabSections = [
  ['intro', 'escenario', 'proyectos'],
  ['servicios', 'proceso'],
  ['sobre-mi'],
]

const clamp = (value: number) => Math.min(100, Math.max(0, value))
const keyStep: Record<string, (value: number) => number> = {
  ArrowLeft: (v) => v - 5,
  ArrowDown: (v) => v - 5,
  ArrowRight: (v) => v + 5,
  ArrowUp: (v) => v + 5,
  PageDown: (v) => v - 20,
  PageUp: (v) => v + 20,
  Home: () => 0,
  End: () => 100,
}

type Copy = (typeof copy)[Locale]

/** Sketch ↔ web comparison: sketch on the left, real capture on the right. */
function Compare({
  t,
  active,
  image,
  onOpen,
}: {
  t: Copy
  active: number
  image: (index: number) => string
  onOpen: () => void
}) {
  const [pos, setPos] = useState(50)
  const frame = useRef<HTMLDivElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const moveTo = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect()
    if (!box || box.width === 0) return
    setPos(clamp(Math.round(((clientX - box.left) / box.width) * 100)))
  }
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || (event.target as Element).closest('button')) return
    dragging.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    handle.current?.focus({ preventScroll: true })
    moveTo(event.clientX)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(event.clientX)
  }
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId)
  }
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const next = keyStep[event.key]
    if (!next) return
    event.preventDefault()
    setPos((value) => clamp(next(value)))
  }

  return (
    <div className="bm-compare">
      <div className="bm-compare-top">
        <span className="bm-note bm-note-start" aria-hidden="true">
          <span className="bm-note-text">{t.compareNotes[0]}</span>
          <svg className="bm-note-arrow" viewBox="0 0 100 70" fill="none">
            <path
              className="bm-note-stroke"
              pathLength="1"
              d={notePaths[0]}
              stroke="var(--note)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="bm-compare-label">{t.compareLabel}</span>
        <span className="bm-note bm-note-end" aria-hidden="true">
          <span className="bm-note-text">{t.compareNotes[1]}</span>
          <svg className="bm-note-arrow" viewBox="0 0 100 70" fill="none">
            <path
              className="bm-note-stroke"
              pathLength="1"
              d={notePaths[1]}
              stroke="var(--note)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
      <div
        className="bm-hero-screen"
        ref={frame}
        style={{ '--pos': pos } as CSSProperties}
        onPointerDown={onPointerDown}
        // keep the handle focused: the default mousedown would move focus away
        onMouseDown={(event) => {
          if (!(event.target as Element).closest('button')) event.preventDefault()
        }}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="bm-compare-layer">
          {studies.map((study, i) => (
            <img
              key={study.slug}
              className="bm-hero-layer bm-compare-web"
              data-current={active === i}
              aria-hidden={active !== i}
              src={image(i)}
              alt={
                active === i
                  ? `${study.name}: ${t.projectTypes[i]}. ${t.captureNote}`
                  : ''
              }
              width="1440"
              height="900"
              draggable={false}
            />
          ))}
        </div>
        <div className="bm-compare-layer bm-compare-top-layer">
          {studies.map((study, i) => (
            <img
              key={study.slug}
              className="bm-hero-layer bm-compare-sketch"
              data-current={active === i}
              aria-hidden={active !== i}
              src={`/media/sketch-${study.slug}.webp`}
              alt={active === i ? `${study.name}: ${t.sketchAlt}` : ''}
              width="1586"
              height="992"
              draggable={false}
            />
          ))}
        </div>
        <div
          className="bm-compare-handle"
          ref={handle}
          role="slider"
          tabIndex={0}
          aria-label={t.compareAria}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pos}
          aria-valuetext={`${pos} % ${t.compareValue}`}
          onKeyDown={onKeyDown}
        >
          <span className="bm-grip" aria-hidden="true">
            <MoveHorizontal size={22} strokeWidth={2.4} />
          </span>
        </div>
        <button
          className="bm-compare-open"
          type="button"
          onClick={onOpen}
          aria-label={`${t.approach}: ${studies[active].name}`}
        >
          <ArrowUpRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

/** Hand-drawn loop that traces itself around a link on hover / focus. */
function Scribble() {
  return (
    <svg
      className="bm-scribble"
      viewBox="0 0 160 64"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        pathLength="1"
        d="M138 9 C 112 -2, 44 -3, 18 14 C -2 28, 14 58, 74 60 C 132 62, 160 40, 148 18 C 142 7, 120 4, 96 5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function Portfolio() {
  const [locale, setLocale] = useState<Locale>(() => {
    const value = new URLSearchParams(window.location.search).get('lang')
    return value === 'ca' || value === 'en' ? value : 'es'
  })
  const [active, setActive] = useState(0)
  const [detail, setDetail] = useState(0)
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const t = copy[locale]
  const motion = usePortfolioMotion()
  const currentTab = useActiveSection(tabSections)
  const image = (index: number) =>
    `/studies/${studies[index].slug}-${locale}.png`
  const demoUrl = (index: number) => `/${locale}/${studies[index].slug}/`

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.description)
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', t.title)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', t.description)
    const url = new URL(window.location.href)
    if (locale === 'es') url.searchParams.delete('lang')
    else url.searchParams.set('lang', locale)
    window.history.replaceState(null, '', url)
  }, [locale, t])

  const openStudy = (index: number) => {
    setDetail(index)
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const box = dialog.current
      if (!box) return
      const items = [
        ...box.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ]
      if (items.length === 0) {
        event.preventDefault()
        box.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement
      if (event.shiftKey && (current === first || current === box)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      } else if (!box.contains(current)) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      root.style.overflow = overflow
      if (previous && previous.isConnected) previous.focus()
    }
  }, [open])

  return (
    <div className="bm-site" ref={motion.site}>
      <div
        className="bm-scroll-progress"
        ref={motion.progress}
        aria-hidden="true"
      />
      <a className="bm-skip" href="#contenido">
        {t.skip}
      </a>
      <div className="bm-topbar">
        <header className="bm-header bm-wrap" id="inicio">
          <a className="bm-brand" href="#inicio" aria-label={t.home}>
            <span aria-hidden="true">b/m</span>
            <span className="bm-brand-name">Bruno Murua</span>
          </a>
          <nav className="bm-tabs" aria-label={t.navLabel}>
            {tabs.map((id, i) => (
              <a
                key={id}
                href={`#${id}`}
                className="bm-tab"
                aria-current={currentTab === i ? 'location' : undefined}
              >
                <span className="bm-tab-num" aria-hidden="true">
                  0{i + 1}
                </span>
                {t.nav[i]}
              </a>
            ))}
          </nav>
          <div className="bm-header-actions">
            <div className="bm-language" role="group" aria-label={t.language}>
              {languages.map(([code, name]) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-label={name}
                  aria-pressed={locale === code}
                  onClick={() => setLocale(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <a className="bm-contact-link" href="#contacto">
              {t.talk}
              <ArrowUpRight size={16} aria-hidden="true" />
              <Scribble />
            </a>
          </div>
        </header>
      </div>
      <main id="contenido">
        <section
          className="bm-intro bm-wrap"
          id="intro"
          aria-labelledby="intro-title"
        >
          <h1 id="intro-title">
            {t.heading[0]}
            <br />
            {t.heading[1]}
          </h1>
          <div>
            <p>{t.intro}</p>
            <a href="#proyectos">
              {t.explore}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
        <section className="bm-showcase" id="escenario" aria-label={t.select}>
          <div className="bm-stage" ref={motion.stage}>
            <Compare
              t={t}
              active={active}
              image={image}
              onOpen={() => openStudy(active)}
            />
            <div className="bm-showcase-bottom">
              <div
                className="bm-project-switch"
                role="group"
                aria-label={t.select}
              >
                {studies.map((study, i) => (
                  <button
                    type="button"
                    key={study.slug}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                  >
                    {study.name}
                  </button>
                ))}
              </div>
              <p>{t.notice}</p>
              <span className="bm-page" aria-hidden="true">
                p. 01
              </span>
            </div>
          </div>
          <p className="bm-sr-only" aria-live="polite">
            {t.selected}: {studies[active].name}. {t.projectTypes[active]}
          </p>
        </section>
        <section
          className="bm-work bm-wrap"
          id="proyectos"
          aria-labelledby="work-title"
        >
          <div className="bm-section-head">
            <h2 id="work-title">{t.workTitle}</h2>
            <p>{t.workIntro}</p>
          </div>
          <div className="bm-work-grid">
            {studies.map((study, i) => (
              <article
                className={`bm-work-card card-${study.slug}`}
                key={study.slug}
              >
                <button
                  className="bm-card-art"
                  type="button"
                  onClick={() => openStudy(i)}
                  aria-label={`${t.approach}: ${study.name}`}
                >
                  <img
                    className="bm-card-sketch"
                    src={`/media/sketch-${study.slug}.webp`}
                    alt=""
                    loading="lazy"
                    width="1586"
                    height="992"
                  />
                  <img
                    className="bm-card-shot"
                    src={image(i)}
                    alt=""
                    loading="lazy"
                    width="1440"
                    height="1000"
                  />
                  <span>
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </span>
                </button>
                <div className="bm-card-meta">
                  <h3>{study.name}</h3>
                  <span>{t.concept}</span>
                </div>
                <p className="bm-project-type">{t.projectTypes[i]}</p>
                <p className="bm-study-description">
                  {t.projectDescriptions[i]}
                </p>
                <dl className="bm-case-reasons">
                  {t.projectNotes[i].map((text, n) => (
                    <div key={t.caseLabels[n]}>
                      <dt>{t.caseLabels[n]}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
                <a className="bm-open-demo" href={demoUrl(i)}>
                  {t.demo}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <span className="bm-page" aria-hidden="true">
            p. 02
          </span>
        </section>
        <section
          className="bm-services bm-wrap"
          id="servicios"
          aria-labelledby="service-title"
        >
          <h2 id="service-title">{t.serviceTitle}</h2>
          <div className="bm-service-grid">
            <figure className="bm-sketch-sheet">
              <img
                src="/media/sketch-atelier.webp"
                alt={t.sketchAlt}
                loading="lazy"
                width="1586"
                height="992"
              />
            </figure>
            <ul>
              {t.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <span className="bm-page" aria-hidden="true">
            p. 03
          </span>
        </section>
        <section
          className="bm-process bm-wrap"
          id="proceso"
          aria-labelledby="process-title"
        >
          <h2 id="process-title">{t.processTitle}</h2>
          <ol>
            {t.steps.map(([title, text], i) => (
              <li key={title}>
                <div>
                  <span className="bm-step-number" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>

              </li>
            ))}
          </ol>
          <span className="bm-page" aria-hidden="true">
            p. 04
          </span>
        </section>
        <section
          className="bm-about bm-wrap"
          id="sobre-mi"
          aria-labelledby="about-title"
        >
          <article className="bm-notebook">
            <div className="bm-notebook-body">
              <h2 id="about-title">{t.aboutTitle}</h2>
              <p>{t.about}</p>
              <p>{t.aboutMore}</p>
              <a href="/experiencia">
                {locale === 'en' ? 'My experience (in Spanish)' : locale === 'ca' ? 'La meva experiència (en castellà)' : 'Mi experiencia, más allá del portfolio'}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <div className="bm-profile-links">
                <a
                  href="https://www.linkedin.com/in/bruno-murua"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/zero-rehq"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.github}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
              <span className="bm-location">{t.location}</span>
            </div>
            <span className="bm-monogram" aria-hidden="true">
              b/m
            </span>
          </article>
          <span className="bm-page" aria-hidden="true">
            p. 05
          </span>
        </section>
        <section
          className="bm-contact"
          id="contacto"
          aria-labelledby="contact-title"
        >
          <div className="bm-wrap bm-contact-grid">
            <ArrowUpRight className="bm-contact-arrow" aria-hidden="true" />
            <div>
              <h2 id="contact-title">{t.contactTitle}</h2>
              <p>{t.contactIntro}</p>
            </div>
            <div className="bm-contact-actions">
              <ul className="bm-contact-checklist">
                {t.contactChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                href={`mailto:hola@zero-rehq.dev?subject=${encodeURIComponent(t.subject)}`}
              >
                {t.email}
                <ArrowUpRight size={22} aria-hidden="true" />
                <Scribble />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="bm-footer bm-wrap">
        <a href="#inicio">
          Bruno Murua<span>© {new Date().getFullYear()}</span>
        </a>
        <span>{t.footer}</span>
        <a href="/experiencia">{locale === 'en' ? 'Experience (ES)' : locale === 'ca' ? 'Experiència (ES)' : 'Experiencia'}</a>

        <a href="#inicio">
          {t.back}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </footer>
      {open && (
        <div
          className="bm-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false)
          }}
        >
          <div
            className="bm-dialog"
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="study-title"
            tabIndex={-1}
          >
            <div className="bm-dialog-top">
              <h2 id="study-title">{studies[detail].name}</h2>
              <button
                type="button"
                ref={closeButton}
                aria-label={t.close}
                onClick={() => setOpen(false)}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <p>{t.projectDescriptions[detail]}</p>
            <dl className="bm-case-reasons">
              {t.projectNotes[detail].map((text, n) => (
                <div key={t.caseLabels[n]}>
                  <dt>{t.caseLabels[n]}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <a className="bm-open-demo" href={demoUrl(detail)}>
              {t.demo}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="bm-capture-note">{t.captureNote}</p>
            <img
              src={image(detail)}
              alt={`${studies[detail].name}: ${t.projectTypes[detail]}`}
              width="1440"
              height="1000"
            />
          </div>
        </div>
      )}
    </div>
  )
}
// Curved stroke + hand-drawn arrow head in one path (viewBox 100x70).
// [0] "así empieza" curls down-right onto the sketch, [1] "así queda"
// curls down-left onto the finished web.
const notePaths = [
  'M6 8 C 38 2, 70 20, 84 56 M 70 50 L 84 58 L 90 42',
  'M94 8 C 62 2, 30 20, 16 56 M 30 50 L 16 58 L 10 42',
]
