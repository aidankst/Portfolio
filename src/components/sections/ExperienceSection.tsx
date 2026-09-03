import { experience } from '../../content/portfolio'
import { SectionHeading } from '../ui/SectionHeading'
import { Tags } from '../ui/Tags'

export function ExperienceSection() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="Experience"
          title="Working across transformation and technology."
          description="Experience spanning business transformation, software and machine-learning research, and operational analysis—connected by practical problem-solving, clearer decisions, and reliable delivery."
        />

        <ol className="timeline">
          {experience.map((item, index) => (
            <li key={`${item.organization}-${item.period}`} className="timeline-item">
              <div className="timeline-item__index">{String(index + 1).padStart(2, '0')}</div>
              <div className="timeline-item__when">
                <span>{item.period}</span>
                <span>{item.location}</span>
              </div>
              <div className="timeline-item__content">
                <div className="timeline-item__role">
                  <h3>{item.role}</h3>
                  <span>{item.type}</span>
                </div>
                <p className="timeline-item__organization">{item.organization}</p>
                <p>{item.summary}</p>
                <Tags values={item.skills} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
