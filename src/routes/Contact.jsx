import { useId, useRef, useState } from 'react'
import Page from '../components/ui/Page'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import { seo } from '../content/site'
import { contact } from '../content/contact'

const ROLES = ['Recruiter', 'Business', 'Other']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address, like name@company.com.'
  if (!v.role) e.role = 'Please choose who you are.'
  if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  return e
}

function Field({ id, label, error, optional, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex justify-between font-medium">
        <span>{label}</span>
        {optional && <span className="t-label">Optional</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="text-[0.875rem] text-danger">{error}</p>}
    </div>
  )
}

const inputCls = (err) =>
  `w-full rounded-[16px] border bg-white px-5 py-4 text-[1.0625rem] outline-none transition-colors focus:border-ink focus:shadow-[0_0_0_1px_#000] ${err ? 'border-danger' : 'border-[#8b9299]'}`

export default function Contact() {
  const uid = useId()
  const [values, setValues] = useState({ name: '', email: '', role: '', company: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [handedOff, setHandedOff] = useState(false)
  const formRef = useRef(null)

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }
  const fieldErr = (k) => (touched[k] ? errors[k] : undefined)
  const aria = (k) => ({
    'aria-invalid': fieldErr(k) ? true : undefined,
    'aria-describedby': fieldErr(k) ? `${uid}-${k}-error` : undefined,
  })

  const choosePath = (role) => {
    setValues((v) => ({ ...v, role }))
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => document.getElementById(`${uid}-name`)?.focus({ preventScroll: true }), 400)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, role: true, message: true })
    const firstBad = ['name', 'email', 'role', 'message'].find((k) => errs[k])
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad}`)?.focus()
      return
    }
    const subject = `${values.role === 'Recruiter' ? 'Role enquiry' : values.role === 'Business' ? 'Project enquiry' : 'Enquiry'} — ${values.name.trim()}${values.company.trim() ? `, ${values.company.trim()}` : ''}`
    const body = [
      values.message.trim(),
      '',
      '—',
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `I'm a: ${values.role}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
    ].filter((l) => l !== null).join('\n')
    setHandedOff(true)
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <Page seo={seo.contact}>
      <PageHero id="contact-title" title="Let’s talk." pill={false}>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 md:flex-row md:flex-wrap md:gap-x-8" data-reveal="fade">
          <a href={`mailto:${contact.email}`} className="t-lead link-u break-all">{contact.email}</a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="t-lead link-u">
            WhatsApp {contact.whatsappLabel}<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="t-lead link-u">
            {contact.linkedinLabel}<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* Two paths */}
        <ul aria-label="Who are you?" className="mt-12 grid w-full max-w-[66rem] gap-4 text-left md:grid-cols-2" data-stagger>
          {contact.paths.map((p, i) => (
            <li key={p.key} className={`flex min-h-[19rem] flex-col justify-between gap-8 rounded-[24px] p-7 md:p-9 ${i === 0 ? 'bg-card-blue' : 'bg-card-yellow'}`}>
              <div>
                <h2 className="t-h2">{p.title}</h2>
                <p className="mt-4 text-[1.125rem] leading-snug">{p.body}</p>
              </div>
              <Button down className="w-fit" onClick={() => choosePath(i === 0 ? 'Recruiter' : 'Business')}>Write as a {i === 0 ? 'recruiter' : 'business'}</Button>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Form */}
      <section ref={formRef} className="scroll-mt-[var(--nav-h)] pb-[var(--section-y)]" aria-labelledby="form-title">
        <div className="wrap">
          <div className="mx-auto max-w-[34em] text-center">
            <h2 id="form-title" className="t-h2" data-reveal="lines">Send a message.</h2>
            <p className="t-lead mt-4">
              When you press send, your own email app will open with this message filled in. Nothing is sent until you send it from there.
            </p>
          </div>

          <form noValidate onSubmit={onSubmit} className="panel mx-auto mt-12 flex max-w-[52rem] flex-col gap-7 p-6 md:p-10" aria-describedby={`${uid}-note`}>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <Field id={`${uid}-name`} label="Name" error={fieldErr('name')}>
                <input id={`${uid}-name`} name="name" autoComplete="name" value={values.name} onChange={set('name')} onBlur={blur('name')} className={inputCls(fieldErr('name'))} {...aria('name')} required />
              </Field>
              <Field id={`${uid}-email`} label="Email" error={fieldErr('email')}>
                <input id={`${uid}-email`} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set('email')} onBlur={blur('email')} className={inputCls(fieldErr('email'))} {...aria('email')} required />
              </Field>
            </div>

            <fieldset className="flex flex-col gap-3" aria-describedby={fieldErr('role') ? `${uid}-role-error` : undefined}>
              <legend className="mb-3 font-medium">I’m a…</legend>
              <div className="flex flex-wrap gap-2" id={`${uid}-role`} tabIndex={-1}>
                {ROLES.map((r) => (
                  <label key={r} className={`cursor-pointer rounded-full border px-5 py-2 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${values.role === r ? 'border-ink bg-ink text-white' : 'border-[#8b9299] bg-white hover:border-ink'}`}>
                    <input type="radio" name="role" value={r} checked={values.role === r} onChange={(e) => { set('role')(e); setTouched((t) => ({ ...t, role: true })) }} className="sr-only" />
                    {r}
                  </label>
                ))}
              </div>
              {fieldErr('role') && <p id={`${uid}-role-error`} className="text-[0.875rem] text-danger">{fieldErr('role')}</p>}
            </fieldset>

            <Field id={`${uid}-company`} label="Company" optional>
              <input id={`${uid}-company`} name="company" autoComplete="organization" value={values.company} onChange={set('company')} className={inputCls(false)} />
            </Field>

            <Field id={`${uid}-message`} label="Message" error={fieldErr('message')}>
              <textarea id={`${uid}-message`} name="message" rows={6} value={values.message} onChange={set('message')} onBlur={blur('message')} className={`${inputCls(fieldErr('message'))} resize-y`} {...aria('message')} required />
            </Field>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id={`${uid}-note`} className="t-label">Opens your email app</p>
             <Button type="submit" className="w-fit">Open email app</Button>
            </div>

            <div aria-live="polite">
              {handedOff && (
                <p className="rounded-[16px] bg-card-pale p-5">
                  Your email app should now be open with the message ready. It hasn’t been sent yet — press send there.
                  If nothing opened, email <a href={`mailto:${contact.email}`} className="link-u">{contact.email}</a> directly.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </Page>
  )
}
