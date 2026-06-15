import { FormEvent, useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import SectionIntro from '../components/SectionIntro'
import { contactDetails, offices } from '../data/site'

export default function ContactPage() {
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '')
    const company = String(formData.get('company') || '')
    const email = String(formData.get('email') || '')
    const details = String(formData.get('details') || '')

    const subject = encodeURIComponent(`SHA enquiry from ${name || 'website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\nProject details:\n${details}`,
    )

    window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`
    setMessage('Your email client should open with the enquiry details populated.')
  }

  return (
    <>
      <section className="page-hero section">
        <div className="container page-hero__content">
          <SectionIntro
            eyebrow="Contact"
            blueTitle="Start the conversation"
            whiteTitle="without the usual friction"
            description="If you need delivery-focused M&E input, BIM coordination support or technical assurance on a live project, get in touch directly."
          />
        </div>
      </section>

      <section className="section">
        <div className="container card-grid card-grid--two">
          {offices.map((office) => (
            <article key={office.city} className="card office-card interactive-card">
              <div className="icon-badge">
                <MapPin size={20} />
              </div>
              <h3>{office.city}</h3>
              <p>{office.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--offset">
        <div className="container contact-layout">
          <article className="card contact-card">
            <span className="eyebrow">Direct details</span>
            <div className="contact-detail">
              <Mail size={18} />
              <div>
                <span>Email</span>
                <strong>{contactDetails.email}</strong>
              </div>
            </div>
            <div className="contact-detail">
              <Phone size={18} />
              <div>
                <span>Phone</span>
                <strong>{contactDetails.phone}</strong>
              </div>
            </div>
            <p className="footer-note">{contactDetails.note}</p>
          </article>

          <article className="card contact-card">
            <span className="eyebrow">Project enquiry</span>
            <h3>Use the form to prepare a direct email.</h3>
            <p>This prototype opens your email client with the enquiry details completed. Honest software. Revolutionary concept.</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input className="input" type="text" name="name" required />
              </label>
              <label>
                Company
                <input className="input" type="text" name="company" />
              </label>
              <label>
                Email
                <input className="input" type="email" name="email" required />
              </label>
              <label>
                Project details
                <textarea className="textarea" name="details" rows={6} required />
              </label>
              <button className="button button--primary" type="submit">
                Prepare email enquiry
              </button>
              {message ? <p className="form-message">{message}</p> : null}
            </form>
          </article>
        </div>
      </section>
    </>
  )
}
