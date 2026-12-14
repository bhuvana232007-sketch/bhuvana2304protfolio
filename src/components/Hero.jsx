import { Download, Mail, Sparkles } from 'lucide-react';
import heroWorkspaceImg from '../assets/hero-workspace.jpg';
import { profileData } from '../data/portfolioData';
import { useTypingEffect } from '../hooks/useTypingEffect';
import SocialLinks from './SocialLinks';
import './Hero.css';

export default function Hero({ onOpenResume }) {
  const typedRole = useTypingEffect(profileData.typingRoles);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-ambient hero-ambient--blue" aria-hidden="true" />
      <div className="hero-ambient hero-ambient--purple" aria-hidden="true" />

      <div className="container hero-grid">
        {/* LEFT SIDE: Realistic professional study & coding workspace image */}
        <div className="hero-media-col animate-fade-up">
          <div className="hero-image-frame">
            <img
              src={heroWorkspaceImg}
              alt="Modern Computer Science student study workspace with laptop displaying programming code and technical books"
              className="hero-image"
              loading="eager"
              decoding="async"
            />
            <div className="hero-floating-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>B.Sc. Computer Science • Chennai</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Name, Role, Typing animation, Introduction, CTAs, Social icons */}
        <div className="hero-content-col animate-fade-up animate-delay-1">
          <div className="hero-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Software Developer Portfolio</span>
          </div>

          <h1 className="hero-name">{profileData.name}</h1>

          <p className="hero-static-role">{profileData.role}</p>

          <div className="hero-typing-row" aria-live="polite">
            <span className="typing-prefix">&gt;_</span>
            <span className="typing-text">{typedRole}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-intro">{profileData.introduction}</p>

          <p className="hero-subdescription">{profileData.shortDescription}</p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenResume}
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={scrollToContact}
            >
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero-social-row">
            <span className="hero-social-label">Connect:</span>
            <SocialLinks variant="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}
