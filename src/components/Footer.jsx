import { Code2 } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import SocialLinks from './SocialLinks';
import './Footer.css';

export default function Footer({ onSelectCategory }) {
  const scrollTo = (id, categoryId = null) => {
    if (categoryId) {
      onSelectCategory(categoryId, true);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              <Code2 size={16} />
            </span>
            <span className="footer-brand-name">{profileData.name}</span>
          </div>
          <p className="footer-tagline">
            {profileData.role} • Building responsive, user-friendly software
            applications.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('about');
            }}
          >
            About
          </a>
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('skills', 'skills');
            }}
          >
            Skills
          </a>
          <a
            href="#education"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('education', 'education');
            }}
          >
            Education
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('projects', 'projects');
            }}
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('contact');
            }}
          >
            Contact
          </a>
        </nav>

        <div className="footer-social-col">
          <SocialLinks variant="footer" />
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} {profileData.name}. Built with React &amp; Vite.</p>
      </div>
    </footer>
  );
}
