import ButtonLink from '../components/ButtonLink'
import SectionIntro from '../components/SectionIntro'
import { sectors } from '../data/site'

export default function SectorsPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="container page-hero__content">
          <SectionIntro
            eyebrow="Sectors"
            blueTitle="Different environments"
            whiteTitle="different technical pressures"
            description="SHA adapts its design and coordination approach to suit the specific operational, spatial and delivery demands of each sector."
          />
        </div>
      </section>

      <section className="section">
        <div className="container card-grid card-grid--two">
          {sectors.map((sector) => (
            <article className="card sector-panel interactive-card" key={sector.name}>
              <span className="pill">{sector.name}</span>
              <div className="sector-panel__row">
                <div>
                  <span className="service-detail__label">Key challenges</span>
                  <p>{sector.challenge}</p>
                </div>
                <div>
                  <span className="service-detail__label">How SHA responds</span>
                  <p>{sector.approach}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--offset">
        <div className="container feature-slab">
          <div className="feature-slab__copy">
            <span className="eyebrow">What stays consistent</span>
            <h2 className="split-heading">
              <span className="split-heading__blue">Coordination quality</span>
              <span className="split-heading__white">does not move with sector type</span>
            </h2>
            <span className="heading-underline" aria-hidden="true" />
            <p>
              The constraints change from sector to sector. The need for technically credible, buildable and coordinated design
              does not. SHA carries the same delivery discipline into each environment while adapting the response to suit the
              project.
            </p>
          </div>
          <div className="feature-slab__panel card">
            <div className="mini-stat">
              <strong>Spatial pressure</strong>
              <span>Resolved through clear service hierarchy, route planning and model-led review.</span>
            </div>
            <div className="mini-stat">
              <strong>Operational constraints</strong>
              <span>Understood early so access, phasing and maintainability are not treated as afterthoughts.</span>
            </div>
            <div className="mini-stat">
              <strong>Performance targets</strong>
              <span>Integrated into design decisions so compliance and technical outcomes move together.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Need sector-specific support</span>
              <h2 className="cta-panel__title">Bring SHA into the project before coordination risk compounds.</h2>
              <p>Early technical structure creates better options than late-stage firefighting. Unsurprising, but still widely ignored.</p>
            </div>
            <div className="cta-panel__actions">
              <ButtonLink to="/contact">Talk through your sector</ButtonLink>
              <ButtonLink to="/services" variant="secondary">
                Review services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
