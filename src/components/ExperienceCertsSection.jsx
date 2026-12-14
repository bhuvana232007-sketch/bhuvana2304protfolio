import { Award, Briefcase, Calendar, Building2 } from 'lucide-react';
import { certificationsData, internshipsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ExperienceCertsSection.css';

export default function ExperienceCertsSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`experience-section reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="exp-certs-grid">
          {/* INTERNSHIP EXPERIENCE */}
          <div className="exp-column">
            <span className="section-pill">
              <Briefcase size={14} aria-hidden="true" />
              <span>Internship Experience</span>
            </span>
            <h2 className="section-title">Industry Exposure</h2>
            <p className="section-subtitle">
              Practical training experiences focused on front-end development and
              modern React applications.
            </p>

            <div className="internship-list">
              {internshipsData.map((intern) => (
                <article key={intern.id} className="internship-card">
                  <div className="internship-header">
                    <div>
                      <h3 className="internship-role">{intern.role}</h3>
                      <div className="internship-org">
                        <Building2 size={15} aria-hidden="true" />
                        <span>{intern.organization}</span>
                      </div>
                    </div>
                    <span className="internship-duration">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{intern.duration}</span>
                    </span>
                  </div>

                  <p className="internship-summary">{intern.summary}</p>

                  <div className="internship-tags">
                    {intern.tags.map((tag) => (
                      <span key={tag} className="internship-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div className="certs-column">
            <span className="section-pill">
              <Award size={14} aria-hidden="true" />
              <span>Certifications</span>
            </span>
            <h2 className="section-title">Credentials</h2>
            <p className="section-subtitle">
              Verified academic and technical certifications supporting continuous
              learning.
            </p>

            {certificationsData.items.length > 0 ? (
              <div className="certs-list">
                {certificationsData.items.map((cert) => (
                  <article key={cert.id} className="cert-card">
                    <div className="cert-badge-row">
                      <span className="cert-provider-badge">
                        {cert.provider || certificationsData.provider}
                      </span>
                      {cert.date && <span className="cert-date">{cert.date}</span>}
                    </div>
                    <h3 className="cert-title">{cert.title}</h3>
                    {cert.description && (
                      <p className="cert-desc">{cert.description}</p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <article className="cert-card cert-card--ready">
                <div className="cert-badge-row">
                  <span className="cert-provider-badge">
                    {certificationsData.provider}
                  </span>
                  <span className="cert-status-tag">Details Pending</span>
                </div>
                <h3 className="cert-title">NPTEL Certification</h3>
                <p className="cert-desc">
                  Section prepared to showcase NPTEL course title, score, and
                  verification details once provided in{' '}
                  <code>src/data/portfolioData.js</code>.
                </p>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
