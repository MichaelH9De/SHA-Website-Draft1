import { CheckCircle2, Compass, Layers3, ShieldCheck } from 'lucide-react'
import ButtonLink from '../components/ButtonLink'
import SectionIntro from '../components/SectionIntro'

const principles = [
  {
    title: 'Design intent only matters if it can be delivered',
    text: 'SHA exists to close the gap between well-presented design and technically disciplined delivery.',
  },
  {
    title: 'Coordination must include access and installation logic',
    text: 'A spatially neat model is not enough if plant cannot be maintained or services cannot be installed in sequence.',
  },
  {
    title: 'Technical assurance should happen before problems arrive on site',
    text: 'Review is built into the process so projects are not left carrying obvious risk into construction.',
  },
]

const differentiators = [
  {
    icon: Layers3,
    title: 'BIM used as a decision tool',
    text: 'Revit MEP and model coordination are used to solve delivery questions, not just create visual confidence.',
  },
  {
    icon: Compass,
    title: 'Structured around practical outcomes',
    text: 'SHA keeps the work anchored to procurement, access, sequencing and the constraints that shape live projects.',
  },
  {
    icon: ShieldCheck,
    title: 'Calm, technically credible communication',
    text: 'Clients, architects, contractors and wider teams get direct technical input without unnecessary noise or inflated language.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="container page-hero__content">
          <SectionIntro
            eyebrow="About SHA"
            blueTitle="Design intent"
            whiteTitle="meets construction reality"
            description="Steven A Hunt & Associates is a UK-based M&E building services consultancy focused on practical delivery, rigorous coordination and information that holds up under project pressure."
          />
        </div>
      </section>

      <section className="section">
        <div className="container two-column-layout">
          <div className="card narrative-card">
            <span className="pill">Who SHA is</span>
            <h3>Technical partner first. Consultancy second.</h3>
            <p>
              SHA supports developers, contractors, architects, commercial clients and public sector teams with mechanical,
              electrical, public health and BIM-led coordination services shaped around buildability.
            </p>
            <p>
              The practice is positioned for projects where design cannot stop at theory. Decisions must survive plant access,
              ceiling congestion, sequencing pressure and the operational demands of the finished building.
            </p>
          </div>

          <div className="stack">
            {principles.map((item) => (
              <article className="card interactive-card" key={item.title}>
                <div className="icon-badge">
                  <CheckCircle2 size={20} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Approach"
            blueTitle="BIM, coordination"
            whiteTitle="and technical rigour"
            description="SHA bridges the gap between concept design and what actually needs to happen for a building to be coordinated, procured and delivered."
          />
          <div className="card-grid card-grid--three">
            {differentiators.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="card interactive-card">
                  <div className="icon-badge">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container feature-slab">
          <div className="feature-slab__copy">
            <span className="eyebrow">Team positioning</span>
            <h2 className="split-heading">
              <span className="split-heading__blue">Experienced teams</span>
              <span className="split-heading__white">working close to delivery</span>
            </h2>
            <span className="heading-underline" aria-hidden="true" />
            <p>
              SHA is designed to feel measured, technically credible and useful at the points where projects typically carry the
              most risk. That means experienced engineering input, disciplined coordination and clearer communication with the
              wider team.
            </p>
            <p>
              The practice is not trying to sound louder than competitors. It is focused on being more useful than them when the
              details start to matter.
            </p>
          </div>
          <div className="feature-slab__panel card">
            <div className="mini-stat">
              <strong>Buildability mindset</strong>
              <span>Access, maintenance, installation sequence and workable clearances are treated as design criteria.</span>
            </div>
            <div className="mini-stat">
              <strong>Coordination discipline</strong>
              <span>Service hierarchy, route ownership and trade interfaces are resolved before late-stage pressure compounds.</span>
            </div>
            <div className="mini-stat">
              <strong>Trusted delivery presence</strong>
              <span>SHA stays relevant from early design through to the practical decisions that shape site outcomes.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Closer look</span>
              <h2 className="cta-panel__title">The message is simple. SHA is built for real project conditions.</h2>
              <p>
                If your team needs a consultancy partner that understands where design intent usually breaks down, this is the
                right conversation to start.
              </p>
            </div>
            <div className="cta-panel__actions">
              <ButtonLink to="/contact">Start a conversation</ButtonLink>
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
