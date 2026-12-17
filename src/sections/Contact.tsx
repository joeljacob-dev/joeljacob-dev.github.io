import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import { Monogram } from '../components/Nav'
import { MaskReveal, Reveal } from '../components/Reveal'
import { person } from '../content/profile'
import { scrollToId } from '../lib/scroll'

const TOPICS = ['Recruitment: a role I could fill', 'Freelance: SEO or growth project', 'Freelance: photography or video', 'Collaboration: AI or software', 'Something else']

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }

  /**
   * The site is static, so the form composes an email in the visitor's own mail app.
   * Nothing is sent to a server. See README "Contact form" to swap in a form backend.
   */
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') || '').trim()
    const email = String(f.get('email') || '').trim()
    const topic = String(f.get('topic') || '')
    const message = String(f.get('message') || '').trim()
    const next: Record<string, string> = {}
    if (!name) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please add a valid email address.'
    if (message.length < 10) next.message = 'Please write a little more (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)
      first?.focus()
      return
    }
    const subject = `${topic.split(':')[0]} enquiry from ${name}`
    const body = `${message}\n\n${name}\n${email}\n\nTopic: ${topic}`
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <MaskReveal as="h2" className="display text-[15vw] leading-[0.9] text-paper md:text-[8rem]">
          Let's build <em className="text-mist">what's</em>
          <br />
          <em className="text-volt">next.</em>
        </MaskReveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal className="space-y-10">
            <p className="max-w-md text-lg leading-relaxed text-mist">
              Hiring for SEO, growth or marketing technology? Need a campaign planned, a site audited or a story shot? I'd like to hear about it.
            </p>

            <div>
              <p className="eyebrow mb-3">Email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${person.email}`} className="display break-all text-3xl text-paper underline decoration-white/15 underline-offset-8 transition-colors hover:decoration-volt md:text-4xl">
                  {person.email}
                </a>
                <button type="button" onClick={copy} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-mist transition-colors hover:border-volt hover:text-paper" aria-label="Copy email address">
                  {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
                </button>
                <span role="status" className="text-xs text-ash">
                  {copied ? 'Copied' : ''}
                </span>
              </div>
            </div>

            <ul className="divide-y divide-white/5 border-y border-white/5">
              <ContactRow label="LinkedIn" value={person.linkedinLabel} href={person.linkedin} external />
              {person.github && <ContactRow label="GitHub" value={person.github.replace(/^https?:\/\//, '')} href={person.github} external />}
              <ContactRow label="CV" value="Download PDF" href={person.cvPath} download icon={<Download size={16} aria-hidden />} />
              <li className="flex items-center justify-between py-5">
                <span className="eyebrow">Based in</span>
                <span className="flex items-center gap-2 text-paper">
                  <MapPin size={15} className="text-ash" aria-hidden /> {person.location}
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={submit} noValidate className="glass rounded-3xl p-6 md:p-10" aria-describedby="form-note">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
                <Field label="Your email" name="email" type="email" autoComplete="email" error={errors.email} />
              </div>
              <div className="mt-5">
                <label htmlFor="topic" className="eyebrow mb-2 block">
                  What's it about?
                </label>
                <select id="topic" name="topic" className="w-full appearance-none rounded-xl border border-white/10 bg-void/60 px-4 py-3.5 text-paper outline-none transition-colors focus:border-volt">
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="eyebrow mb-2 block">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-white/10 bg-void/60 px-4 py-3.5 text-paper outline-none transition-colors focus:border-volt"
                />
                {errors.message && (
                  <p id="message-error" className="mt-2 text-sm text-[#ff9a9a]">
                    {errors.message}
                  </p>
                )}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p id="form-note" className="max-w-xs text-xs leading-relaxed text-ash">
                  Opens your email app with the message ready to send. Nothing is stored on this site.
                </p>
                <button type="submit" className="btn btn-primary">
                  {sent ? 'Opened in your email app' : 'Compose email'} {sent ? <Check size={16} aria-hidden /> : <Send size={16} aria-hidden />}
                </button>
              </div>
              <p role="status" className="sr-only">
                {sent ? 'Your email app should now be open with the message filled in.' : ''}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', autoComplete, error }: { label: string; name: string; type?: string; autoComplete?: string; error?: string }) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow mb-2 block">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="w-full rounded-xl border border-white/10 bg-void/60 px-4 py-3.5 text-paper outline-none transition-colors focus:border-volt"
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-[#ff9a9a]">
          {error}
        </p>
      )}
    </div>
  )
}

function ContactRow({ label, value, href, external, download, icon }: { label: string; value: string; href: string; external?: boolean; download?: boolean; icon?: React.ReactNode }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: true } : {})}
        className="group flex items-center justify-between gap-4 py-5"
      >
        <span className="eyebrow">{label}</span>
        <span className="flex items-center gap-2 text-right text-paper transition-colors group-hover:text-volt">
          {value} {icon ?? <ArrowUpRight size={16} aria-hidden />}
          {external && <span className="sr-only">(opens in a new tab)</span>}
        </span>
      </a>
    </li>
  )
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Monogram size={30} />
          <p className="text-sm text-ash">
            © {new Date().getFullYear()} {person.name}. Every visual on this site is procedural, rendered live.
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <a href={`mailto:${person.email}`} className="flex items-center gap-2 text-ash hover:text-paper">
            <Mail size={14} aria-hidden /> Email
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="text-ash hover:text-paper">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('top')
            }}
            className="flex items-center gap-2 text-ash hover:text-paper"
          >
            Top <ArrowUp size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
