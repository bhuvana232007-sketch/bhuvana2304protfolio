import { useState } from 'react';
import { Check, ExternalLink, FolderGit2 } from 'lucide-react';
import jobPortalImg from '../assets/project-job-portal.jpg';
import portfolioImg from '../assets/project-portfolio.jpg';
import { projectsData } from '../data/portfolioData';
import { GitHubIcon } from './SocialLinks';
import './ProjectsSection.css';

const PROJECT_IMAGES = {
  'job-portal': jobPortalImg,
  'student-portfolio': portfolioImg,
};

export default function ProjectsSection() {
  const [repoNoticeId, setRepoNoticeId] = useState(null);

  const handlePendingRepo = (projectId) => {
    setRepoNoticeId(projectId);
    setTimeout(() => {
      setRepoNoticeId((prev) => (prev === projectId ? null : prev));
    }, 4000);
  };

  return (
    <div id="projects" className="panel-section">
      <div className="panel-header">
        <div>
          <span className="panel-eyebrow">Practical Applications</span>
          <h3 className="panel-title">My Projects</h3>
          <p className="panel-subtitle">
            Hands-on web applications built with clean, reusable component
            architecture and responsive user interfaces.
          </p>
        </div>
        <div className="panel-stat-chip">
          <span>{projectsData.length} Featured Projects</span>
        </div>
      </div>

      <div className="projects-grid">
        {projectsData.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-media-wrap">
              <img
                src={PROJECT_IMAGES[project.id]}
                alt={`${project.title} showcase preview`}
                className="project-image"
                loading="lazy"
                decoding="async"
              />
              <span className="project-tech-pill">{project.technology}</span>
            </div>

            <div className="project-body">
              <div className="project-title-row">
                <FolderGit2 size={18} className="project-title-icon" aria-hidden="true" />
                <h4 className="project-title">{project.title}</h4>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-features-wrap">
                <span className="project-features-label">Key Features</span>
                <ul className="project-features-list">
                  {project.features.map((feature) => (
                    <li key={feature} className="project-feature-item">
                      <Check size={14} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-tags-row">
                {project.techTags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm project-github-btn"
                  >
                    <GitHubIcon size={16} />
                    <span>View on GitHub</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <div className="project-repo-pending-wrap">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm project-github-btn"
                      onClick={() => handlePendingRepo(project.id)}
                    >
                      <GitHubIcon size={16} />
                      <span>GitHub Repository</span>
                    </button>
                    {repoNoticeId === project.id && (
                      <p className="project-repo-notice" role="status">
                        Repository URL not yet linked — add it in{' '}
                        <code>src/data/portfolioData.js</code>.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
