import ButtonLink from '../components/ButtonLink'
import SectionIntro from '../components/SectionIntro'
import { caseStudy } from '../data/site'

export default function CaseStudyPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="container page-hero__content">
          <SectionIntro
            eyebrow={caseStudy.eyebrow}
            blueTitle="Detailed"
            whiteTitle="case study structure"
            description="A technical case study should explain why the project mattered, what was delivered and how coordination decisions translated into practical outcomes."
          />
        </div>
      </section>

      <section className="section">
        <div className="container case-study-grid">
          <article className="card case-study-card">
            <span className="pill">Project overview</span>
            <h2>{caseStudy.name}</h2>
            <div className="project-facts">
              <div>
                <span>Client</span>
                <strong>{caseStudy.client}</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>{caseStudy.location}</strong>
              </div>
              <div>
                <span>Value</span>
                <strong>{caseStudy.value}</strong>
              </div>
            </div>
          </article>

          <article className="card case-study-card">
            <span className="service-detail__label">Background</span>
            <p>{caseStudy.background}</p>
            <span className="service-detail__label">Overview</span>
            <p>{caseStudy.overview}</p>
          </article>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="M&E solution"
            blueTitle="Technical response"
            whiteTitle="broken into clear parts"
            description="The strength of the page comes from explaining how systems, coordination and assurance were handled in a way clients and delivery teams can both follow."
          />
          <div className="card-grid card-grid--two">
            {caseStudy.solutionBlocks.map((block) => (
              <article className="card interactive-card" key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Challenges and solutions"
            blueTitle="Problem pressure"
            whiteTitle="answered with structure"
            description="This is where the case study earns trust. It shows specific technical challenges and the reasoning used to resolve them."
          />
          <div className="stack">
            {caseStudy.challengeSolutions.map((item) => (
              <article className="card challenge-row" key={item.challenge}>
                <div>
                  <span className="service-detail__label">Challenge</span>
                  <p>{item.challenge}</p>
                </div>
                <div>
                  <span className="service-detail__label">SHA response</span>
                  <p>{item.solution}</p>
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
              <span className="eyebrow">Outcome</span>
              <h2 className="cta-panel__title">{caseStudy.outcome}</h2>
              <p>
                The final section should reinforce results without drifting into vague celebration. Keep it calm. Keep it
                provable. Keep it technically useful.
              </p>
            </div>
            <div className="cta-panel__actions">
              <ButtonLink to="/projects">Back to projects</ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                Create live case studies
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
