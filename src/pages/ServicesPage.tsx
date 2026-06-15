import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import SectionIntro from '../components/SectionIntro'
import { services } from '../data/site'

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="container page-hero__content">
          <SectionIntro
            eyebrow="Services"
            blueTitle="Integrated capability"
            whiteTitle="built around delivery"
            description="SHA provides mechanical, electrical, public health, sustainability, BIM and technical assurance services that work together as one coordinated technical system."
          />
        </div>
      </section>

      <section className="section">
        <div className="container section-stack">
          {services.map((service, index) => (
            <article key={service.slug} className={`service-block ${index % 2 === 1 ? 'service-block--reverse' : ''}`}>
              <div className="service-block__summary card">
                <span className="eyebrow">Service 0{index + 1}</span>
                <h2 className="service-block__title">{service.name}</h2>
                <p>{service.summary}</p>
                <ul className="inline-list">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="service-block__detail card">
                <div className="service-detail">
                  <span className="service-detail__label">What it is</span>
                  <p>{service.what}</p>
                </div>
                <div className="service-detail">
                  <span className="service-detail__label">Why it matters</span>
                  <p>{service.why}</p>
                </div>
                <div className="service-detail">
                  <span className="service-detail__label">How SHA delivers it</span>
                  <p>{service.how}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--offset">
        <div className="container integrated-banner card">
          <div>
            <span className="eyebrow">Integration matters</span>
            <h2 className="integrated-banner__title">These services are designed to reinforce one another.</h2>
            <p>
              Mechanical choices affect electrical infrastructure. Public health routes compete with structure and ceiling zones.
              Sustainability analysis informs system design. BIM coordination ties the whole thing together. SHA treats those
              links as central to project performance.
            </p>
          </div>
          <Link to="/projects/buildability-case-study" className="text-link">
            See a case study structure <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Technical support</span>
              <h2 className="cta-panel__title">Need one specialist service or a fully coordinated offer.</h2>
              <p>SHA can support focused packages or integrated delivery depending on project stage, risk profile and team need.</p>
            </div>
            <div className="cta-panel__actions">
              <ButtonLink to="/contact">Discuss a requirement</ButtonLink>
              <ButtonLink to="/sectors" variant="ghost">
                Explore sectors
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
