import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function ContactUs() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.contact.eyebrow}</span>
          <h1 className="section-title">{t.contact.title}</h1>
          <p className="section-description">{t.contact.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="section-label">{t.contact.infoLabel}</span>

            <h2 className="section-title">
              {t.contact.infoTitle} <span>{t.contact.infoHighlight}</span>
            </h2>

            <p className="section-description">{t.contact.infoDescription}</p>

            <div className="contact-info-item">
              <span>✉</span>
              <div>
                <strong>{t.contact.emailTitle}</strong>
                <p>{t.contact.emailDetails}</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span>⌖</span>
              <div>
                <strong>{t.contact.projectTitle}</strong>
                <p>{t.contact.projectName}</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card card">
            {submitted ? (
              <div className="form-success">
                <span>✓</span>

                <h2>{t.contact.successTitle}</h2>

                <p>{t.contact.successMessage}</p>

                <button
                  className="btn btn-primary"
                  onClick={() => setSubmitted(false)}
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="contact-name">{t.contact.name}</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder={t.contact.placeholderName}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">{t.contact.email}</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder={t.contact.placeholderEmail}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">{t.contact.subject}</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder={t.contact.placeholderSubject}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">{t.contact.message}</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    placeholder={t.contact.placeholderMessage}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-submit"
                >
                  {t.contact.send} ↗
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default ContactUs;
