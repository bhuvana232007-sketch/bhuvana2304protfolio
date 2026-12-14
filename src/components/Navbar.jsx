import { useEffect, useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', type: 'section' },
  { id: 'about', label: 'About', type: 'section' },
  { id: 'skills', label: 'Skills', type: 'category' },
  { id: 'education', label: 'Education', type: 'category' },
  { id: 'projects', label: 'Projects', type: 'category' },
  { id: 'contact', label: 'Contact', type: 'section' },
];

export default function Navbar({ activeCategory, onSelectCategory, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (item) => {
    setMenuOpen(false);

    if (item.type === 'category') {
      onSelectCategory(item.id, true);
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar-header ${scrolled ? 'navbar-header--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick({ id: 'home', type: 'section' });
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <Code2 size={18} />
          </span>
          <span className="brand-text">
            S. Bhuvana<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isCategoryActive =
              item.type === 'category' && activeCategory === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isCategoryActive ? 'nav-link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-sm btn-outline-accent navbar-resume-btn"
            onClick={onOpenResume}
          >
            Resume
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-nav-drawer">
          <nav className="container mobile-nav-list" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${
                  item.type === 'category' && activeCategory === item.id
                    ? 'mobile-nav-link--active'
                    : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-primary mobile-resume-btn"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
            >
              Download Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
