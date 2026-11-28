import { type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../../data/contact';
import '../../styles/components/Footer.css';

const EXPLORE_LINKS = [
  { label: 'Our Services', to: '/solutions' },
  { label: 'How We Work', to: '/how-we-work' },
  { label: 'Projects', to: '/projects' },
  { label: 'Industries', to: '/industries' },
  { label: 'About', to: '/about' },
];

export default function Footer() {
  const handlePlaceholderClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-top">
          {/* Column 1: Brand Information */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <img
                src="/logo-white.svg"
                alt="LEAGUE Consultancy Logo"
                className="footer-logo"
              />
              <span className="footer-brand-name">LEAGUE CONSULTANCY</span>
            </Link>
            <p className="footer-tagline">AI · Software · Robotics · Engineering</p>
            <div className="footer-contact-row">
              <a
                href="mailto:info@leagueconsultancy.com"
                className="footer-email"
              >
                info@leagueconsultancy.com
              </a>
              <span>Ahmedabad · India · Worldwide</span>
            </div>
          </div>

          {/* Right Group: Explore + Get in Touch */}
          <div className="footer-links-group">
            <div>
              <p className="footer-col-heading">Explore</p>
              <nav className="footer-nav" aria-label="Explore navigation">
                {EXPLORE_LINKS.map((link) => (
                  <Link key={link.to} to={link.to} className="footer-nav-link">
                    {link.label}
                  </Link>
                ))}
                <a
                  href="#faqs"
                  onClick={handlePlaceholderClick}
                  className="footer-nav-link"
                >
                  FAQs
                </a>
              </nav>
            </div>

            <div>
              <p className="footer-col-heading">Get in Touch</p>
              <nav className="footer-nav" aria-label="Get in touch navigation">
                <Link to="/contact" className="footer-nav-link">
                  Contact Us
                </Link>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p className="footer-copyright">
              © {new Date().getFullYear()} LEAGUE Consultancy. All rights reserved.
            </p>
            <Link to="/privacy-policy" className="footer-legal-link">
              Privacy Policy
            </Link>
          </div>

          <div className="footer-socials" aria-label="Social links">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 32 32"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.256.59 4.46 1.712 6.4L3.2 28.8l6.584-1.696a12.74 12.74 0 0 0 6.22 1.624h.004c7.068 0 12.796-5.732 12.796-12.8 0-3.416-1.332-6.628-3.748-9.044A12.71 12.71 0 0 0 16.004 3.2zm0 23.384h-.004a10.6 10.6 0 0 1-5.408-1.48l-.388-.232-3.908 1.008 1.044-3.808-.252-.4a10.56 10.56 0 0 1-1.628-5.672c0-5.844 4.756-10.6 10.604-10.6 2.832 0 5.492 1.104 7.492 3.104a10.53 10.53 0 0 1 3.1 7.496c0 5.848-4.756 10.604-10.652 10.584zm5.812-7.936c-.32-.16-1.888-.932-2.18-1.036-.292-.108-.504-.16-.716.16-.212.316-.82 1.036-1.008 1.248-.184.212-.372.24-.688.08-.32-.16-1.348-.496-2.568-1.584-.948-.848-1.588-1.892-1.776-2.212-.184-.316-.02-.488.14-.648.144-.144.32-.372.48-.56.16-.184.212-.316.32-.532.104-.212.052-.4-.028-.56-.08-.16-.716-1.724-.98-2.36-.256-.62-.52-.536-.716-.544h-.612c-.212 0-.556.08-.848.4-.292.316-1.112 1.088-1.112 2.652s1.14 3.076 1.3 3.288c.16.212 2.244 3.428 5.436 4.808.76.328 1.352.524 1.812.668.76.244 1.452.208 2 .128.608-.092 1.888-.772 2.152-1.516.264-.744.264-1.38.184-1.516-.08-.132-.292-.212-.612-.372z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
