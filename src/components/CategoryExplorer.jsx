import { ArrowRight, Code2, GraduationCap, Laptop, Layers } from 'lucide-react';
import { categories } from '../data/portfolioData';
import SkillsSection from './SkillsSection';
import EducationSection from './EducationSection';
import ProjectsSection from './ProjectsSection';
import './CategoryExplorer.css';

const CATEGORY_ICONS = {
  skills: Code2,
  education: GraduationCap,
  projects: Laptop,
};

export default function CategoryExplorer({
  activeCategory,
  onSelectCategory,
  detailPanelRef,
}) {
  return (
    <section
      id="explore"
      className="explorer-section"
      aria-label="Interactive Portfolio Categories"
    >
      <div className="container">
        <div className="section-heading-row">
          <div>
            <span className="section-pill">
              <Layers size={14} aria-hidden="true" />
              <span>Interactive Explorer</span>
            </span>
            <h2 className="section-title">Explore My Profile</h2>
            <p className="section-subtitle">
              Select any category below to dynamically inspect my technical stack,
              academic qualifications, and practical applications.
            </p>
          </div>
        </div>

        {/* THREE INTERACTIVE CATEGORY CARDS */}
        <div
          className="category-cards-grid"
          role="tablist"
          aria-label="Portfolio categories"
        >
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isSelected = activeCategory === cat.id;

            return (
              <div
                key={cat.id}
                className={`category-card ${
                  isSelected ? 'category-card--active' : ''
                }`}
                onClick={() => onSelectCategory(cat.id, true)}
              >
                <div className="category-card-top">
                  <div
                    className={`category-icon-box ${
                      isSelected ? 'category-icon-box--active' : ''
                    }`}
                  >
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <span className="category-badge">
                    {isSelected ? 'Selected' : cat.badge}
                  </span>
                </div>

                <h3 className="category-card-title">{cat.title}</h3>
                <p className="category-card-desc">{cat.description}</p>

                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`category-panel-${cat.id}`}
                  aria-label={`${cat.cta} ${cat.title}`}
                  className={`category-explore-btn ${
                    isSelected ? 'category-explore-btn--active' : ''
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCategory(cat.id, true);
                  }}
                >
                  <span>{cat.cta}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        {/* DYNAMIC CATEGORY DETAIL PANEL */}
        <div
          ref={detailPanelRef}
          id={`category-panel-${activeCategory}`}
          role="tabpanel"
          className="category-detail-shell"
        >
          <div key={activeCategory} className="category-panel-transition">
            {activeCategory === 'skills' && <SkillsSection />}
            {activeCategory === 'education' && <EducationSection />}
            {activeCategory === 'projects' && <ProjectsSection />}
          </div>
        </div>
      </div>
    </section>
  );
}
