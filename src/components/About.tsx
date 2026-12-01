import SectionHeading from './SectionHeading'
import { profile, skillGroups } from '../data/profile'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          index="01"
          title="About"
          description="A quick look at the tools and areas I work with."
        />
        <div className="about-grid">
          <div className="about-copy">
            <p className="about-lead">{profile.intro}</p>
            <p>
              I care about maintainable code, secure authentication flows and interfaces that stay
              fast and clear. Most of my work spans clean .NET APIs and typed React frontends, with
              Gemini-powered features where they genuinely help.
            </p>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3 className="mono">{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
