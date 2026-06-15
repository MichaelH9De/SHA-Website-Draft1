import {
  ArrowRight,
  Building2,
  Cable,
  ClipboardCheck,
  Compass,
  DraftingCompass,
  Layers3,
  Wrench,
} from 'lucide-react'
import ButtonLink from '../components/ButtonLink'
import SectionIntro from '../components/SectionIntro'
import { differentiators, processSteps, projects, sectors, services } from '../data/site'
import { Link } from 'react-router-dom'

const heroPoints = [
  'Mechanical, electrical and public health design',
  'Revit MEP coordination aligned to delivery needs',
  'Technical assurance grounded in construction reality',
]

const assuranceSignals = ['RIBA stages 2-6', 'ISO 19650 mindset', 'TM59 / Part L support', 'Buildability reviews']

const serviceIcons = [DraftingCompass, Cable, Wrench, Compass, Layers3, ClipboardCheck]
const differentiatorIcons = [Building2, Layers3, Wrench, ClipboardCheck]

export default function HomePage() {
  return (
    <>
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">UK M&amp;E consultancy</span>
            <h1 className="split-heading split-heading--hero">
              <span className="split-heading__blue">Coordinated M&amp;E</span>
              <span className="split-heading__white">Built for delivery</span>
            </h1>
            <span className="heading-underline" aria-hidden="true" />
            <p className="hero-copy__lead">
              Steven A Hunt &amp; Associates delivers mechanical, electrical, public health and BIM-led coordination for
              projects that need technical rigour, practical buildability and clearer routes from design intent to site reality.
            </p>

            <div className="hero-actions">
              <ButtonLink to="/contact">Start a technical conversation</ButtonLink>
              <ButtonLink to="/services" variant="secondary">
                Explore capabilities
              </ButtonLink>
            </div>

            <ul className="hero-points">
              {heroPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="hero-visual card">
            <div className="hero-visual__glow" aria-hidden="true" />
            <div className="hero-visual__panel">
              <span className="mini-label">Coordination matrix</span>
              <div className="hero-metric-grid">
                {assuranceSignals.map((signal) => (
                  <div className="hero-metric" key={signal}>
                    <strong>{signal}</strong>
                    <span>Delivery-critical focus area</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-diagram" aria-hidden="true">
              <div className="hero-diagram__card hero-diagram__card--primary">
                <span>Access</span>
                <strong>Installation + maintenance checked</strong>
              </div>
              <div className="hero-diagram__card">
                <span>Coordination</span>
                <strong>Trade interfaces resolved early</strong>
              </div>
              <div className="hero-diagram__card">
                <span>Assurance</span>
                <strong>Information aligned to delivery stage</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Why SHA"
            blueTitle="Buildability"
            whiteTitle="changes the standard"
            description="SHA does not stop at clash status. The real test is whether services can be installed, accessed, maintained and coordinated within the actual constraints of the project."
          />
          <div className="card-grid card-grid--four">
            {differentiators.map((item, index) => {
              const Icon = differentiatorIcons[index]
              return (
                <article className="card interactive-card" key={item.title}>
                  <div className="icon-badge">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Core capabilities"
            blueTitle="Integrated"
            whiteTitle="technical services"
            description="Mechanical, electrical, public health, sustainability and BIM coordination delivered as one coherent technical offer."
          />
          <div className="card-grid card-grid--three">
            {services.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
                <article className="card interactive-card" key={service.slug}>
                  <div className="icon-badge">
                    <Icon size={20} />
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.summary}</p>
                  <ul className="inline-list">
                    {service.bullets.slice(0, 2).map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Sector coverage"
            blueTitle="Complex sectors"
            whiteTitle="handled with discipline"
            description="SHA adapts technical approach to the risk profile, operational demands and coordination pressures of each sector rather than forcing one template across all projects."
          />
          <div className="card-grid card-grid--three">
            {sectors.map((sector) => (
              <article className="card interactive-card" key={sector.name}>
                <span className="pill">{sector.name}</span>
                <p className="card-kicker">Key challenge</p>
                <h3>{sector.challenge}</h3>
                <p>{sector.approach}</p>
              </article>
            ))}
          </div>
          <div className="section-link-row">
            <Link to="/sectors" className="text-link">
              View sectors overview <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Selected project direction"
            blueTitle="Delivery"
            whiteTitle="through complexity"
            description="Representative project narratives showing how SHA frames coordination, technical assurance and practical buildability."
          />
          <div className="card-grid card-grid--three">
            {projects.map((project) => (
              <article className="card project-card interactive-card" key={project.name}>
                <div className="project-card__meta">
                  <span className="pill">{project.type}</span>
                  <span>{project.location}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <ul className="inline-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="section-link-row">
            <Link to="/projects" className="text-link">
              See projects and case study structure <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container process-layout">
          <SectionIntro
            eyebrow="How SHA works"
            blueTitle="RIBA aligned"
            whiteTitle="without becoming abstract"
            description="The workflow stays close to the realities of sequencing, trade interfaces and the level of information teams actually need at each stage."
          />
          <div className="timeline">
            {processSteps.map((step, index) => (
              <article className="timeline-item" key={step.title}>
                <span className="timeline-item__index">0{index + 1}</span>
                <div className="timeline-item__body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Next step</span>
              <h2 className="cta-panel__title">Need a consultancy team that thinks past the model review.</h2>
              <p>
                SHA is built for project teams who need coordinated design that survives procurement, installation and long-term
                operation.
              </p>
            </div>
            <div className="cta-panel__actions">
              <ButtonLink to="/contact">Talk to SHA</ButtonLink>
              <ButtonLink to="/about" variant="ghost">
                Read the approach
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
