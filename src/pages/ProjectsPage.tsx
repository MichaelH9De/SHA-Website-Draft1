import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ButtonLink from '../components/ButtonLink'
import SectionIntro from '../components/SectionIntro'
import { projects } from '../data/site'

const themes = [
  {
    title: 'Coordination',
    text: 'Projects are shaped around service hierarchy, interfaces and the points where design packages usually start fighting each other.',
  },
  {
    title: 'Technical delivery',
    text: 'The measure of success is whether information supports decisions, procurement and installation rather than just looking resolved.',
  },
  {
    title: 'Buildability',
    text: 'Access, replacement paths, workable ceiling zones and real installation logic are treated as core engineering questions.',
  },
]

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="container page-hero__content">
          <SectionIntro
            eyebrow="Projects"
            blueTitle="Complex work"
            whiteTitle="explained with clarity"
            description="This prototype projects page uses representative narratives to show how SHA would frame delivery, coordination and buildability in case study content."
          />
        </div>
      </section>

      <section className="section">
        <div className="container two-column-layout">
          <div className="card narrative-card">
            <span className="pill">Project philosophy</span>
            <h3>Projects matter because they prove how technical thinking behaves under pressure.</h3>
            <p>
              A project page should not just announce that a building exists. It should show the coordination logic, the
              delivery challenges and the specific decisions that moved the scheme forward. That is the lens SHA brings.
            </p>
            <p>
              Replace the representative project profiles below with live SHA work when approved material becomes available.
            </p>
          </div>

          <div className="stack">
            {themes.map((theme) => (
              <article className="card interactive-card" key={theme.title}>
                <h3>{theme.title}</h3>
                <p>{theme.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container card-grid card-grid--three">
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
          <Link to="/projects/buildability-case-study" className="text-link">
            Open the detailed case study structure <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Case studies</span>
              <h2 className="cta-panel__title">Give the work enough detail to prove technical credibility.</h2>
              <p>
                When live project content is available, this structure is ready to carry deeper engineering narrative without
                slipping into vague brochure language.
              </p>
            </div>
            <div className="cta-panel__actions">
              <ButtonLink to="/projects/buildability-case-study">Open case study</ButtonLink>
              <ButtonLink to="/contact" variant="ghost">
                Build the live version
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
