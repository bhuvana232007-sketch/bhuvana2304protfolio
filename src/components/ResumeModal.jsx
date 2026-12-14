import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  educationTimeline,
  internshipsData,
  profileData,
  projectsData,
  skillGroups,
} from '../data/portfolioData';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHtml = () => {
    const resumeHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${profileData.name} - Resume</title>
<style>
  body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0 0 4px; font-size: 28px; color: #0f172a; }
  .role { font-size: 16px; font-weight: 600; color: #2563eb; margin: 0 0 12px; }
  h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; color: #4f46e5; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 4px; margin: 22px 0 10px; }
  h3 { font-size: 15px; margin: 8px 0 2px; }
  p { margin: 4px 0 8px; font-size: 14px; color: #334155; }
  ul { margin: 4px 0 10px; padding-left: 18px; font-size: 14px; color: #334155; }
  .meta { font-size: 13px; color: #64748b; }
</style>
</head>
<body>
  <h1>${profileData.name}</h1>
  <p class="role">${profileData.role} | ${profileData.collegeLocation}</p>
  <p>${profileData.introduction}</p>

  <h2>Education</h2>
  ${educationTimeline
    .map(
      (ed) => `<h3>${ed.degree}</h3>
      <p class="meta">${ed.institution}</p>
      <p>${ed.details}</p>`
    )
    .join('')}

  <h2>Technical Skills</h2>
  <ul>
    ${skillGroups
      .map(
        (g) =>
          `<li><strong>${g.category}:</strong> ${g.skills
            .map((s) => s.name)
            .join(', ')}</li>`
      )
      .join('')}
  </ul>

  <h2>Internship Experience</h2>
  ${internshipsData
    .map(
      (i) => `<h3>${i.role} — ${i.organization} (${i.duration})</h3>
      <p>${i.summary}</p>`
    )
    .join('')}

  <h2>Projects</h2>
  ${projectsData
    .map(
      (p) => `<h3>${p.title} (${p.technology})</h3>
      <p>${p.description}</p>
      <ul>${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>`
    )
    .join('')}
</body>
</html>`;

    const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'S_Bhuvana_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="resume-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="resume-modal-toolbar no-print">
          <div>
            <h2 id="resume-modal-title" className="resume-modal-heading">
              Resume Preview — {profileData.name}
            </h2>
            <p className="resume-modal-note">
              Print / Save as PDF or download a clean HTML copy.
            </p>
          </div>

          <div className="resume-modal-actions">
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={handlePrint}
            >
              <Printer size={15} aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={handleDownloadHtml}
            >
              <Download size={15} aria-hidden="true" />
              <span>Download File</span>
            </button>
            <button
              type="button"
              className="resume-close-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <header className="resume-sheet-header">
            <h3>{profileData.name}</h3>
            <p className="resume-sheet-role">
              {profileData.role} • {profileData.collegeLocation}
            </p>
            <p className="resume-sheet-intro">{profileData.introduction}</p>
          </header>

          <section className="resume-sheet-section">
            <h4>Education</h4>
            {educationTimeline.map((edu) => (
              <div key={edu.id} className="resume-item">
                <strong>{edu.degree}</strong>
                <span className="resume-item-sub">{edu.institution}</span>
                <p>{edu.details}</p>
              </div>
            ))}
          </section>

          <section className="resume-sheet-section">
            <h4>Technical Skills</h4>
            <div className="resume-skills-list">
              {skillGroups.map((group) => (
                <p key={group.category}>
                  <strong>{group.category}:</strong>{' '}
                  {group.skills.map((s) => s.name).join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="resume-sheet-section">
            <h4>Internship Experience</h4>
            {internshipsData.map((intern) => (
              <div key={intern.id} className="resume-item">
                <strong>
                  {intern.role} — {intern.organization}
                </strong>
                <span className="resume-item-sub">Duration: {intern.duration}</span>
                <p>{intern.summary}</p>
              </div>
            ))}
          </section>

          <section className="resume-sheet-section">
            <h4>Projects</h4>
            {projectsData.map((project) => (
              <div key={project.id} className="resume-item">
                <strong>
                  {project.title} ({project.technology})
                </strong>
                <p>{project.description}</p>
                <ul>
                  {project.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
