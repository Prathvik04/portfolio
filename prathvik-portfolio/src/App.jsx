import { useState } from 'react'
import {
  Github, Linkedin, Mail, Download, Menu, X, MapPin, GraduationCap, Award, User,
  Code2, Cpu, BrainCircuit, BarChart3, Cloud, Wrench, ArrowUpRight,
} from 'lucide-react'
import { PROFILE, SKILLS, PROJECTS, EDUCATION, CERTS } from './data'
import profilePicture from './photo.jpg';

const NAV = ['About', 'Skills', 'Projects', 'Education', 'Certifications', 'Contact']
const ICONS = { code: Code2, cpu: Cpu, brain: BrainCircuit, chart: BarChart3, cloud: Cloud, wrench: Wrench }
const isSet = (v) => Boolean(v) && !v.startsWith('REPLACE')
const resumeHref = isSet(PROFILE.resume) ? import.meta.env.BASE_URL + PROFILE.resume : ''

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

function Action({ href, icon: Icon, children, primary, external, download }) {
  const look = primary
    ? 'bg-accent text-ink hover:brightness-110'
    : 'border border-line text-white hover:border-accent hover:text-accent'
  const cls = `inline-flex items-center gap-2 rounded-lg px-5 py-3 font-medium transition ${look} ${focus}`
  if (!isSet(href)) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-lg border border-dashed border-muted px-5 py-3 font-medium text-muted`}
        title="Placeholder: add this link in src/data.js"
      >
        <Icon size={18} aria-hidden="true" /> {children} (add link)
      </span>
    )
  }
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
    >
      <Icon size={18} aria-hidden="true" /> {children}
    </a>
  )
}

function Section({ id, title, icon: Icon, children }) {
  return (
    <section id={id} className="border-t border-line py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 flex items-center gap-3 font-display text-3xl font-bold text-white md:text-4xl">
          <Icon className="text-accent" size={28} aria-hidden="true" /> {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Main">
        <a href="#top" className={`font-display text-xl font-bold text-white ${focus}`}>{PROFILE.name}</a>
        <ul className="hidden gap-7 md:flex">
          {NAV.map((n) => (
            <li key={n}><a href={`#${n.toLowerCase()}`} className={`text-sm text-muted transition hover:text-accent ${focus}`}>{n}</a></li>
          ))}
        </ul>
        <button
          className={`md:hidden ${focus}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-line px-6 pb-4 md:hidden">
          {NAV.map((n) => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3 text-slate-200">{n}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
      <div>
        <p className="rise inline-flex items-center gap-2 text-muted"><MapPin size={16} aria-hidden="true" /> {PROFILE.location}</p>
        <h1 className="rise mt-4 font-display text-6xl font-bold leading-none tracking-tight text-white md:text-8xl" style={{ animationDelay: '.08s' }}>
          {PROFILE.name}
        </h1>
        <p className="rise mt-5 text-xl text-slate-300" style={{ animationDelay: '.16s' }}>{PROFILE.headline}</p>
        <ul className="rise mt-5 flex flex-wrap gap-2" style={{ animationDelay: '.22s' }} aria-label="Roles I am seeking">
          {PROFILE.roles.map((r) => (
            <li key={r} className="rounded-full border border-line bg-panel px-3 py-1 text-sm text-slate-200">{r}</li>
          ))}
        </ul>
        <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: '.3s' }}>{PROFILE.intro}</p>
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.38s' }}>
          <Action primary href={resumeHref} icon={Download} download>Download Resume</Action>
          <Action href={PROFILE.github} icon={Github} external>View GitHub</Action>
          <Action href="#contact" icon={Mail}>Contact Me</Action>
        </div>
      </div>
      <div className="rise mx-auto w-full max-w-xs" style={{ animationDelay: '.3s' }}>
        {PROFILE.photo ? (
          <img src={profilePicture} alt={`Portrait of ${PROFILE.name}`} className="aspect-square w-full rounded-2xl border border-line object-cover" />
        ) : (
          <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-muted bg-panel text-center text-muted">
            <User size={56} aria-hidden="true" />
            <span className="px-6 text-sm">Profile photo placeholder. Add a file to /public and set "photo" in src/data.js.</span>
          </div>
        )}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="about" title="About Me" icon={User}>
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-slate-300">
            {PROFILE.about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Section>

        <Section id="skills" title="Skills" icon={Code2}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map(({ group, icon, items }) => {
              const Icon = ICONS[icon]
              return (
                <div key={group} className="rounded-xl border border-line bg-panel p-6 transition hover:border-accent">
                  <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-white">
                    <Icon size={20} className="text-accent" aria-hidden="true" /> {group}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((i) => <li key={i} className="rounded-md bg-ink px-2.5 py-1 text-sm text-slate-300">{i}</li>)}
                  </ul>
                </div>
              )
            })}
          </div>
        </Section>

        <Section id="projects" title="Projects" icon={BrainCircuit}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <article key={p.title} className="flex flex-col rounded-xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-accent">
                <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
                  {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tags.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-accent">{t}</li>)}
                </ul>
                <div className="mt-auto pt-6">
                  {isSet(p.github) ? (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-white hover:text-accent ${focus}`}>
                      <Github size={18} aria-hidden="true" /> View on GitHub <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-muted" title="Placeholder: add this link in src/data.js">
                      <Github size={18} aria-hidden="true" /> GitHub link (add link)
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education" icon={GraduationCap}>
          {EDUCATION.map((e) => (
            <div key={e.degree} className="max-w-3xl rounded-xl border border-line bg-panel p-6">
              <h3 className="font-display text-xl font-bold text-white">{e.degree}</h3>
              <p className="mt-1 text-slate-300">{e.school}</p>
              <p className="mt-1 text-muted">{e.detail}</p>
            </div>
          ))}
        </Section>

        <Section id="certifications" title="Certifications" icon={Award}>
          <ul className="grid gap-4 md:grid-cols-2">
            {CERTS.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-xl border border-line bg-panel p-5 text-slate-200 transition hover:border-accent">
                <Award size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> {c}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact" icon={Mail}>
          <p className="max-w-xl text-lg text-slate-300">
            I am open to fresher Software Developer, AI/ML Engineer, Data Analyst and Cloud Engineer roles. Reach out through any of these.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Action primary href={isSet(PROFILE.email) ? `mailto:${PROFILE.email}` : ''} icon={Mail}>Email</Action>
            <Action href={PROFILE.linkedin} icon={Linkedin} external>LinkedIn</Action>
            <Action href={PROFILE.github} icon={Github} external>GitHub</Action>
          </div>
          {isSet(PROFILE.email) && <p className="mt-5 text-muted">{PROFILE.email}</p>}
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        {PROFILE.name} | Information Science and Engineering | Bengaluru
      </footer>
    </>
  )
}
