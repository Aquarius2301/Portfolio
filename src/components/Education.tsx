import SectionHeading from './SectionHeading'
import { education } from '../data/profile'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading index="03" title="Education" />
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.degree}>
              <div className="education-card-top">
                <span className="mono">{item.period}</span>
                {item.badge ? <span className="badge mono">{item.badge}</span> : null}
              </div>
              <h3>{item.degree}</h3>
              <p className="education-school">{item.school}</p>
              <p className="education-description">{item.description}</p>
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
