import { ExportOutlined } from '@ant-design/icons'
import SectionHeading from './SectionHeading'
import { projects } from '../data/profile'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          index="04"
          title="Projects"
          description="Selected work across desktop, web and AI-assisted products."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-card-top">
                <span className="project-number mono">0{index + 1}</span>
                <span className="project-period mono">{project.period}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-role mono">{project.role}</p>
              <p className="project-summary">{project.summary}</p>
              <ul className="bullet-list">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span className="chip mono" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-footer">
                <div className="project-links">
                  {project.links.map((link) => (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" key={link.label}>
                      {link.label} <ExportOutlined />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
