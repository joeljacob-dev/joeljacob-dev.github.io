import { ArrowDown, ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { useState } from 'react'
import { InView, TitleLines } from '../components/Reveal'
import { photos } from '../content/film'
import { person } from '../content/profile'
import { scrollToId } from '../lib/scroll'

const roles = [
  'Search & growth strategy',
  'Content strategy',
  'Analytics',
  'Photography',
  'Cinematography',
  'Music & sound',
  'Software & AI',
]

/**
 * The end credits. Every role Joel plays, then the people whose work appears here,
 * then the contact details: the last card the visitor sees.
 */
export default function Credits() {
  return (
    <section id="credits" data-scene="Credits" aria-labelledby="credits-title" className="field-vermilion">
      <div className="shell scene-pad">
        <ul className="mx-auto max-w-3xl space-y-3" aria-label="Roles">
          {roles.map((r, i) => (
            <InView as="li" key={r} delay={i * 60} className="rise credit">
              <span className="role">{r}</span>
              <span className="text-lg font-bold [font-stretch:115%]">Joel Jacob</span>
            </InView>
          ))}
        </ul>
        <ul className="mx-auto mt-16 max-w-3xl space-y-3" aria-label="With thanks">
          <li className="credit">
            <span className="role">Atmosphere photography (Unsplash)</span>
            <span>
              {Object.values(photos)
                .map((p) => p.by)
                .join(', ')}
            </span>
          </li>
          <li className="credit">
            <span className="role">Career-ops (MIT licence)</span>
            <span>Santiago Fernández de Valderrama</span>
          </li>
          <li className="credit">
            <span className="role">Type</span>
            <span>Archivo by Omnibus-Type · Courier Prime by Alan Dague-Greene</span>
          </li>
        </ul>

        <div className="mt-[clamp(6rem,14vw,12rem)]">
          <TitleLines as="h2" id="credits-title" className="title-xl text-[clamp(3rem,10.5vw,11rem)]" lines={['For', 'enquiries']} />
          <p className="lede measure mt-8">
            Hiring for SEO, growth or marketing technology? Need a campaign planned, a site audited or a story shot? I&rsquo;d like to hear about it.
          </p>
          <div className="mt-[clamp(3rem,7vw,5rem)] grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${person.email}`}
                  className="title block break-all text-[clamp(1.5rem,3.2vw,3rem)] underline decoration-2 underline-offset-[0.18em] sm:break-normal"
                >
                  {person.email}
                </a>
                <CopyEmail />
              </div>
              <ul className="mt-10">
                <Row label="LinkedIn" href={person.linkedin} external value={person.linkedinLabel} />
                <Row label="CV" href={person.cvPath} download value="Download PDF" />
                <li className="rule grid grid-cols-[7rem_1fr] gap-4 border-t py-4">
                  <span className="role pt-0.5">Based in</span>
                  <span>{person.location}</span>
                </li>
              </ul>
            </div>
            <CallSheet />
          </div>
        </div>
      </div>
      <footer className="shell rule flex flex-wrap items-center justify-between gap-4 border-t py-6">
        <p className="script">© 2026 Joel Jacob. Every figure here comes from my CV or the project&rsquo;s own records.</p>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('top')
          }}
          className="role underline underline-offset-4"
        >
          Back to the opening titles
        </a>
      </footer>
    </section>
  )
}

function Row({ label, href, value, external, download }: { label: string; href: string; value: string; external?: boolean; download?: boolean }) {
  return (
    <li className="rule border-t">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: true } : {})}
        className="group grid grid-cols-[7rem_1fr_auto] items-center gap-4 py-4"
      >
        <span className="role">{label}</span>
        <span className="underline-offset-4 group-hover:underline">{value}</span>
        {download ? <ArrowDown size={16} aria-hidden /> : <ArrowUpRight size={16} aria-hidden />}
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    </li>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }
  return (
    <>
      <button type="button" onClick={copy} className="btn !min-w-11 !px-3" aria-label="Copy email address">
        {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      </button>
      <span role="status" className="script">
        {copied ? 'Copied' : ''}
      </span>
    </>
  )
}

const TOPICS = ['Recruitment: a role I could fill', 'Freelance: SEO or growth project', 'Freelance: photography or video', 'Collaboration: AI or software', 'Something else']

/**
 * A call sheet. The site is static, so it composes an email in the visitor's own mail app;
 * nothing is sent to or stored on a server.
 */
function CallSheet() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') || '').trim()
    const email = String(f.get('email') || '').trim()
    const topic = String(f.get('topic') || '')
    const message = String(f.get('message') || '').trim()
    const next: Record<string, string> = {}
    if (!name) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please add a valid email address, like name@company.com.'
    if (message.length < 10) next.message = 'Please write a little more (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }
    const subject = `${topic.split(':')[0]} enquiry from ${name}`
    const body = `${message}\n\n${name}\n${email}\n\nTopic: ${topic}`
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const input = 'w-full border-0 border-b-[1.5px] border-current bg-transparent px-0 py-2.5 text-lg outline-none placeholder:text-current/50 focus:border-b-[3px]'
  return (
    <form onSubmit={submit} noValidate aria-labelledby="callsheet-title" aria-describedby="callsheet-note">
      <h3 id="callsheet-title" className="title text-[clamp(1.6rem,2.6vw,2.4rem)]">
        Call sheet
      </h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" error={errors.name} cls={input} />
        <Field label="Your email" name="email" type="email" autoComplete="email" error={errors.email} cls={input} />
      </div>
      <div className="mt-6">
        <label htmlFor="topic" className="role block">
          What&rsquo;s it about?
        </label>
        <select id="topic" name="topic" className={`${input} cursor-pointer`}>
          {TOPICS.map((t) => (
            <option key={t} className="bg-bone text-ink">
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6">
        <label htmlFor="message" className="role block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${input} resize-y`}
        />
        {errors.message && (
          <p id="message-error" className="script mt-2 font-bold">
            {errors.message}
          </p>
        )}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <p id="callsheet-note" className="script max-w-xs">
          Opens your email app with the message ready to send. Nothing is stored on this site.
        </p>
        <button type="submit" className="btn btn-solid">
          {sent ? 'Opened in your email app' : 'Compose email'} {sent ? <Check size={16} aria-hidden /> : <Send size={16} aria-hidden />}
        </button>
      </div>
      <p role="status" className="sr-only">
        {sent ? 'Your email app should now be open with the message filled in.' : ''}
      </p>
    </form>
  )
}

function Field({ label, name, type = 'text', autoComplete, error, cls }: { label: string; name: string; type?: string; autoComplete?: string; error?: string; cls: string }) {
  return (
    <div>
      <label htmlFor={name} className="role block">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cls}
      />
      {error && (
        <p id={`${name}-error`} className="script mt-2 font-bold">
          {error}
        </p>
      )}
    </div>
  )
}
