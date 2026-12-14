import { Compass, Layers, Target, User } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './AboutSection.css';

const PILLARS = [
  {
    icon: Target,
    title: 'Full Stack Aspiration',
    description:
      'Combining Java and Spring Framework fundamentals with modern React.js frontend engineering.',
  },
  {
    icon: Layers,
    title: 'Clean Architecture',
    description:
      'Writing modular, reusable components and structured code designed for maintainability.',
  },
  {
    icon: Compass,
    title: 'Continuous Learning',
    description:
      'Strengthening Data Structures, Algorithms, and SQL skills through practical projects and internships.',
  },
];

export default function AboutSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-section reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="about-card">
          <div className="about-main">
            <span className="section-pill">
              <User size={14} aria-hidden="true" />
              <span>About Me</span>
            </span>

            <h2 className="section-title">
              Building Practical Software with Strong CS Foundations
            </h2>

            <p className="about-lead">{profileData.introduction}</p>

            <p className="about-body">
              Currently pursuing a <strong>B.Sc. in Computer Science</strong> at{' '}
              <strong>
                Prince Shri Venkateshwara Arts and Science College, Chennai
              </strong>
              , I focus on bridging core programming logic with intuitive web
              experiences. Through hands-on internships at{' '}
              <strong>Besant Technology</strong> and{' '}
              <strong>Naan Mudhalvan</strong>, I have applied front-end and
              React.js concepts to real-world UI workflows while building my
              backend proficiency in Java, Spring Framework, and SQL.
            </p>
          </div>

          <div className="about-pillars">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="about-pillar-item">
                  <div className="about-pillar-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="about-pillar-title">{pillar.title}</h3>
                    <p className="about-pillar-desc">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
