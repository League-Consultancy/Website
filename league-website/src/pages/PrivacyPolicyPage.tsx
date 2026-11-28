import ScrollExpand from '../components/ScrollExpand/ScrollExpand';
import '../styles/pages/PrivacyPolicyPage.css';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information We Collect',
    paragraphs: [
      'We may collect personal information that you voluntarily provide to us, such as your name, email address, phone number, and company name when you fill out our contact form or query our services.',
      'We also collect non-personal data automatically through analytics tools (such as Google Analytics), including IP addresses, browser types, operating systems, and page viewing activities, to optimize website performance and user experience.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    paragraphs: ['We use the collected information for the following purposes:'],
    bullets: [
      'To respond to your inquiries and offer consultation services.',
      'To analyze site usage and improve our content, layout, and functionality.',
      'To send periodic newsletters, updates, or marketing materials (from which you can opt out at any time).',
    ],
  },
  {
    title: '3. Cookies and Tracking Technologies',
    paragraphs: [
      'Our website uses cookies and similar tracking technologies to enhance user navigation and gather analytical information. You can manage cookie settings directly in your browser, though disabling them may impact certain features of our site.',
    ],
  },
  {
    title: '4. Data Sharing and Protection',
    paragraphs: [
      'We do not sell, trade, or lease your personal information to third parties. We implement appropriate technical security measures to maintain the safety of your personal data and prevent unauthorized access or disclosure.',
    ],
  },
  {
    title: '5. Third-Party Links',
    paragraphs: [
      'Our website may contain links to external sites (such as LinkedIn). We are not responsible for the privacy practices or content of these third-party platforms.',
    ],
  },
  {
    title: '6. Your Rights',
    paragraphs: [
      'Depending on your location, you have the right to request access to, correction of, or deletion of the personal data we hold about you. For any inquiries regarding your data, please contact us at info@leagueconsultancy.com.',
    ],
    emailLink: 'info@leagueconsultancy.com',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="privacy-page" aria-labelledby="privacy-heading">
      <div className="privacy-container">
        <header className="privacy-header">
          <p className="privacy-eyebrow">TRUST &amp; TRANSPARENCY</p>
          <h1 id="privacy-heading" className="privacy-heading">
            Privacy Policy
          </h1>
          <p className="privacy-updated">Last updated: June 17, 2026</p>
          <p className="privacy-intro">
            At League Consultancy, we value your privacy and are committed to
            protecting your personal data. This Privacy Policy outlines how we
            collect, use, and safeguard your information when you visit our
            website or interact with our services.
          </p>
        </header>

        <div className="privacy-sections">
          {PRIVACY_SECTIONS.map((section, index) => {
            const card = (
              <article key={section.title} className="privacy-section-card">
                <h2 className="privacy-section-title">{section.title}</h2>
                {section.paragraphs.map((paragraph) => {
                  if (section.emailLink && paragraph.includes(section.emailLink)) {
                    const [before, after] = paragraph.split(section.emailLink);
                    return (
                      <p key={paragraph} className="privacy-section-text">
                        {before}
                        <a
                          href={`mailto:${section.emailLink}`}
                          className="privacy-email-link"
                        >
                          {section.emailLink}
                        </a>
                        {after}
                      </p>
                    );
                  }

                  return (
                    <p key={paragraph} className="privacy-section-text">
                      {paragraph}
                    </p>
                  );
                })}
                {section.bullets && (
                  <ul className="privacy-section-list">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            );

            return index === PRIVACY_SECTIONS.length - 1 ? (
              <ScrollExpand key={section.title}>{card}</ScrollExpand>
            ) : (
              card
            );
          })}
        </div>
      </div>
    </section>
  );
}
