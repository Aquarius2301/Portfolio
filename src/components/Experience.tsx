import SectionHeading from './SectionHeading'
import { experiences } from '../data/profile'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading index="02" title="Experience" />
        <div className="timeline">
          {experiences.map((item) => (
            <article className="timeline-item" key={item.company}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-head">
                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">
                    {item.company} <span>· {item.location}</span>
                  </p>
                </div>
                <span className="timeline-period mono">{item.period}</span>
              </div>
              <ul className="bullet-list">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
