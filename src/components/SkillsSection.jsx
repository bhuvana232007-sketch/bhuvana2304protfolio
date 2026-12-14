import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Server,
} from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import './SkillsSection.css';

const SKILL_ICON_MAP = {
  Java: Code2,
  JavaScript: Braces,
  'Data Structures and Algorithms': Cpu,
  HTML: FileCode2,
  CSS: Layers,
  'React.js': Globe,
  'Spring Framework': Server,
  SQL: Database,
  'Git and GitHub': GitBranch,
};

const TOTAL_UNITS = 5;

export default function SkillsSection() {
  return (
    <div id="skills" className="panel-section">
      <div className="panel-header">
        <div>
          <span className="panel-eyebrow">Technical Capabilities</span>
          <h3 className="panel-title">My Skills &amp; Core Stack</h3>
          <p className="panel-subtitle">
            Structured across programming fundamentals, modern frontend engineering,
            Java backend frameworks, databases, and version control.
          </p>
        </div>
        <div className="panel-stat-chip">
          <span>9 Core Technologies</span>
        </div>
      </div>

      <div className="skill-groups-stack">
        {skillGroups.map((group) => (
          <div key={group.category} className="skill-group-block">
            <div className="skill-group-header">
              <h4 className="skill-group-title">{group.category}</h4>
              <p className="skill-group-desc">{group.description}</p>
            </div>

            <div className="skills-cards-grid">
              {group.skills.map((skill) => {
                const Icon = SKILL_ICON_MAP[skill.name] || Code2;
                return (
                  <article key={skill.name} className="skill-card">
                    <div className="skill-card-head">
                      <div className="skill-icon-wrap" aria-hidden="true">
                        <Icon size={20} />
                      </div>
                      <div className="skill-title-wrap">
                        <h5 className="skill-name">{skill.name}</h5>
                        <span className="skill-focus-tag">{skill.focus}</span>
                      </div>
                    </div>

                    <p className="skill-summary">{skill.summary}</p>

                    {/* Qualitative segmented indicator — avoids invented percentage numbers */}
                    <div
                      className="skill-indicator-row"
                      aria-label={`${skill.name} familiarity indicator`}
                    >
                      <div className="skill-segments" aria-hidden="true">
                        {Array.from({ length: TOTAL_UNITS }).map((_, idx) => (
                          <span
                            key={idx}
                            className={`skill-segment ${
                              idx < skill.levelUnits ? 'skill-segment--filled' : ''
                            }`}
                          />
                        ))}
                      </div>
                      <span className="skill-tier-label">{skill.focus}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
