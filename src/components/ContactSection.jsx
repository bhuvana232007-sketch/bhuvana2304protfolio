import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
  GraduationCap,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SocialLinks from './SocialLinks';
import './ContactSection.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactSection() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'validated' | 'error' | 'sent', text: string }
  const [copied, setCopied] = useState(false);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (values.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please enter your message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status) {
      setStatus(null);
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please correct the highlighted fields before continuing.',
      });
      return;
    }

    setErrors({});

    if (profileData.contactEndpoint) {
      try {
        const res = await fetch(profileData.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({
          type: 'sent',
          text: 'Your message has been sent successfully. Thank you for reaching out!',
        });
        setFormData(INITIAL_FORM);
      } catch {
        setStatus({
          type: 'error',
          text: 'Unable to send message right now. Please try again later.',
        });
      }
      return;
    }

    // Honest feedback when no backend/email integration is configured
    setStatus({
      type: 'validated',
      text: 'Your message is validated and ready. Direct email delivery is not configured yet — you can copy the formatted message below or configure an endpoint in src/data/portfolioData.js.',
    });
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${profileData.name}\nFrom: ${formData.name} (${formData.email})\nSubject: ${formData.subject}\n\n${formData.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`contact-section reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="contact-header">
          <span className="section-pill">
            <Mail size={14} aria-hidden="true" />
            <span>Get In Touch</span>
          </span>
          <h2 className="section-title">Contact Information</h2>
          <p className="section-subtitle">
            Open to entry-level software developer roles, Java Full Stack
            opportunities, and front-end / React internships.
          </p>
        </div>

        <div className="contact-grid">
          {/* LEFT INFO CARD */}
          <aside className="contact-info-card">
            <h3 className="contact-card-heading">Let&apos;s Connect</h3>
            <p className="contact-card-text">
              I welcome conversations with recruiters, hiring managers, and
              engineering teams looking for a motivated Computer Science graduate.
            </p>

            <div className="contact-meta-list">
              <div className="contact-meta-item">
                <div className="contact-meta-icon" aria-hidden="true">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <span className="contact-meta-label">Education</span>
                  <p className="contact-meta-value">
                    B.Sc. Computer Science — Prince Shri Venkateshwara Arts and
                    Science College
                  </p>
                </div>
              </div>

              <div className="contact-meta-item">
                <div className="contact-meta-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact-meta-label">Location</span>
                  <p className="contact-meta-value">{profileData.collegeLocation}</p>
                </div>
              </div>
            </div>

            <div className="contact-social-block">
              <span className="contact-social-heading">Professional Profiles</span>
              <SocialLinks variant="contact" />
            </div>
          </aside>

          {/* RIGHT FORM */}
          <form
            className="contact-form-card"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
          >
            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && (
                  <span id="error-name" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <span id="error-email" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Software Developer Opportunity / Interview"
                className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
              />
              {errors.subject && (
                <span id="error-subject" className="field-error" role="alert">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className={`form-input form-textarea ${
                  errors.message ? 'form-input--error' : ''
                }`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
              />
              {errors.message && (
                <span id="error-message" className="field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary contact-submit-btn">
              <Send size={16} aria-hidden="true" />
              <span>Send Message</span>
            </button>

            {status && (
              <div
                className={`form-status form-status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                <div className="form-status-body">
                  {status.type === 'error' ? (
                    <AlertCircle size={18} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  )}
                  <p>{status.text}</p>
                </div>

                {status.type === 'validated' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary copy-msg-btn"
                    onClick={handleCopyMessage}
                  >
                    <Copy size={14} aria-hidden="true" />
                    <span>{copied ? 'Copied!' : 'Copy Formatted Message'}</span>
                  </button>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
