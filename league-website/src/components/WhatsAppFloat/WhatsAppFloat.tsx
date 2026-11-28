import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../../data/contact';
import '../../styles/components/WhatsAppFloat.css';

const ONE_MINUTE_MS = 60_000;

export default function WhatsAppFloat() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowPopup(true);
    }, ONE_MINUTE_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="whatsapp-float-container">
      {showPopup && (
        <div
          className="whatsapp-popup"
          role="dialog"
          aria-label="Contact us prompt"
        >
          <div className="whatsapp-popup-header">
            <p className="whatsapp-popup-title">Need help with a project?</p>
            <button
              type="button"
              className="whatsapp-popup-close"
              onClick={() => setShowPopup(false)}
              aria-label="Dismiss contact prompt"
            >
              ✕
            </button>
          </div>
          <div className="whatsapp-popup-actions">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-popup-btn-primary"
              onClick={() => setShowPopup(false)}
            >
              Chat on WhatsApp
            </a>
            <Link
              to="/contact"
              className="whatsapp-popup-btn-secondary"
              onClick={() => setShowPopup(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-btn"
        aria-label="Contact us on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.256.59 4.46 1.712 6.4L3.2 28.8l6.584-1.696a12.74 12.74 0 0 0 6.22 1.624h.004c7.068 0 12.796-5.732 12.796-12.8 0-3.416-1.332-6.628-3.748-9.044A12.71 12.71 0 0 0 16.004 3.2zm0 23.384h-.004a10.6 10.6 0 0 1-5.408-1.48l-.388-.232-3.908 1.008 1.044-3.808-.252-.4a10.56 10.56 0 0 1-1.628-5.672c0-5.844 4.756-10.6 10.604-10.6 2.832 0 5.492 1.104 7.492 3.104a10.53 10.53 0 0 1 3.1 7.496c0 5.848-4.756 10.604-10.652 10.584zm5.812-7.936c-.32-.16-1.888-.932-2.18-1.036-.292-.108-.504-.16-.716.16-.212.316-.82 1.036-1.008 1.248-.184.212-.372.24-.688.08-.32-.16-1.348-.496-2.568-1.584-.948-.848-1.588-1.892-1.776-2.212-.184-.316-.02-.488.14-.648.144-.144.32-.372.48-.56.16-.184.212-.316.32-.532.104-.212.052-.4-.028-.56-.08-.16-.716-1.724-.98-2.36-.256-.62-.52-.536-.716-.544h-.612c-.212 0-.556.08-.848.4-.292.316-1.112 1.088-1.112 2.652s1.14 3.076 1.3 3.288c.16.212 2.244 3.428 5.436 4.808.76.328 1.352.524 1.812.668.76.244 1.452.208 2 .128.608-.092 1.888-.772 2.152-1.516.264-.744.264-1.38.184-1.516-.08-.132-.292-.212-.612-.372z" />
        </svg>
      </a>
    </div>
  );
}
