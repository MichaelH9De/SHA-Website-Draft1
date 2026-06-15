import ButtonLink from '../components/ButtonLink'
import SectionIntro from '../components/SectionIntro'
import { careersRoles, contactDetails } from '../data/site'

const offerings = [
  'Technically serious project work rather than empty role inflation',
  'A team environment that values clear thinking, coordination discipline and useful output',
  'Exposure to mechanical, electrical, BIM and sustainability workflows that genuinely intersect',
  'A consultancy culture that stays grounded in delivery rather than theatre',
]

export default function CareersPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="container page-hero__content">
          <SectionIntro
            eyebrow="Careers"
            blueTitle="Work with"
            whiteTitle="people who care about detail"
            description="SHA is for engineers and coordinators who want to work on technically demanding projects and produce information that stands up in the real world."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Why join SHA"
            blueTitle="Real technical work"
            whiteTitle="without the usual noise"
            description="The proposition is simple. High standards, collaborative delivery and project work that rewards careful thinking rather than generic consultant behaviour."
          />
          <div className="card-grid card-grid--two">
            {offerings.map((item) => (
              <article key={item} className="card interactive-card">
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Priority roles"
            blueTitle="Mechanical, electrical"
            whiteTitle="BIM and sustainability"
            description="Example role categories to structure a grounded careers page without turning it into a personality cult."
          />
          <div className="card-grid card-grid--two">
            {careersRoles.map((role) => (
              <article key={role.title} className="card interactive-card">
                <span className="pill">{role.title}</span>
                <p>{role.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container feature-slab">
          <div className="feature-slab__copy">
            <span className="eyebrow">Culture</span>
            <h2 className="split-heading">
              <span className="split-heading__blue">Grounded ambition</span>
              <span className="split-heading__white">not empty slogans</span>
            </h2>
            <span className="heading-underline" aria-hidden="true" />
            <p>
              SHA should feel like a place for people who take delivery seriously, communicate clearly and enjoy solving technical
              problems properly. No exaggerated culture language required. The work should do the talking.
            </p>
          </div>
          <div className="feature-slab__panel card">
            <div className="mini-stat">
              <strong>Learning through live coordination</strong>
              <span>Team growth comes from meaningful project exposure and disciplined review, not motivational wallpaper.</span>
            </div>
            <div className="mini-stat">
              <strong>Respect for detail</strong>
              <span>People are expected to think critically, challenge assumptions and care about what happens after issue dates.</span>
            </div>
            <div className="mini-stat">
              <strong>Professional calm</strong>
              <span>Clear technical communication matters as much as technical knowledge. Rare, but useful.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Apply</span>
              <h2 className="cta-panel__title">Interested in the work. Good. Start with a direct conversation.</h2>
              <p>Send a short introduction and relevant experience to {contactDetails.email}. A live recruitment workflow can be added once needed.</p>
            </div>
            <div className="cta-panel__actions">
              <a className="button button--primary" href={`mailto:${contactDetails.email}?subject=SHA%20Careers%20Enquiry`}>
                Email SHA
              </a>
              <ButtonLink to="/contact" variant="ghost">
                Visit contact page
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
