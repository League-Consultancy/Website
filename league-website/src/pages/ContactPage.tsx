import { useState, type FormEvent } from 'react';
import ScrollExpand from '../components/ScrollExpand/ScrollExpand';
import { CONTACT_INFO } from '../data/contact';
import { CAPABILITIES } from '../data/solutions';
import '../styles/pages/ContactPage.css';

const SERVICE_OPTIONS = [...CAPABILITIES.map((cap) => cap.title), 'Other'];

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail('');
    setService(SERVICE_OPTIONS[0]);
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section className="contact-page" aria-labelledby="contact-heading">
      <div className="contact-container">
        <div className="contact-split-card">
          {/* Left Side: Contact Info */}
          <div className="contact-info-side">
            <p className="contact-eyebrow">{CONTACT_INFO.eyebrow}</p>
            <h1 id="contact-heading" className="contact-heading">
              {CONTACT_INFO.heading}
            </h1>
            <p className="contact-subtitle">{CONTACT_INFO.subtitle}</p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <span className="contact-detail-label">Email</span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="contact-detail-value"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-label">Mobile Number</span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="contact-detail-value"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-label">Address</span>
                <p className="contact-detail-value">{CONTACT_INFO.address}</p>
              </div>
            </div>
          </div>

          {/* Subtle Vertical Divider */}
          <div className="contact-divider" aria-hidden="true" />

          {/* Right Side: Contact Form */}
          <div className="contact-form-side">
            {submitted ? (
              <div className="contact-success" role="status">
                <p className="contact-success-title">Message received</p>
                <p className="contact-success-text">
                  Thank you! We&apos;ve noted your inquiry regarding{' '}
                  <strong>{service}</strong> and will reply to{' '}
                  <strong>{email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="contact-submit-btn"
                  onClick={handleReset}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label htmlFor="contact-email" className="contact-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="contact-input"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-service" className="contact-label">
                    Service
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="contact-select"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message" className="contact-label">
                    Message
                    <span className="contact-label-optional">(Optional)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us briefly about your project or requirements..."
                    className="contact-textarea"
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Full-Width Map Integration */}
        <ScrollExpand>
          <div className="contact-map-wrapper">
            <iframe
              title="LEAGUE Consultancy Location — Ahmedabad, Gujarat"
              src={CONTACT_INFO.mapEmbedUrl}
              className="contact-map-iframe"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollExpand>
      </div>
    </section>
  );
}
