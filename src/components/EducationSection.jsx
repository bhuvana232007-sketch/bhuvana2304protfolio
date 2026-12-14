import { BookOpen, GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';
import { educationTimeline } from '../data/portfolioData';
import './EducationSection.css';

export default function EducationSection() {
  return (
    <div id="education" className="panel-section">
      <div className="panel-header">
        <div>
          <span className="panel-eyebrow">Academic Background</span>
          <h3 className="panel-title">Education Timeline</h3>
          <p className="panel-subtitle">
            Formal Computer Science education building strong theoretical and
            practical engineering foundations.
          </p>
        </div>
        <div className="panel-stat-chip">
          <span>Computer Science Foundation</span>
        </div>
      </div>

      <div className="education-timeline">
        {educationTimeline.map((item, index) => {
          const Icon = index === 0 ? GraduationCap : BookOpen;

          return (
            <article key={item.id} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <div className="timeline-icon-circle">
                  <Icon size={20} />
                </div>
                {index < educationTimeline.length - 1 && (
                  <div className="timeline-connector" />
                )}
              </div>

              <div className="timeline-card">
                <div className="timeline-card-top">
                  <span className="timeline-type-badge">{item.type}</span>
                </div>

                <h4 className="timeline-degree">{item.degree}</h4>

                <div className="timeline-institution">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{item.institution}</span>
                </div>

                <p className="timeline-details">{item.details}</p>

                <ul className="timeline-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="timeline-highlight-item">
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
