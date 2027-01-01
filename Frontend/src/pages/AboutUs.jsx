
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function AboutUs() {
  const { t } = useLanguage();

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.about.eyebrow}</span>
          <h1 className="section-title">{t.about.title} <span>{t.about.highlight}</span></h1>
          <p className="section-description">{t.about.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-intro-grid">
          <div className="about-monogram">
            <span>SM</span>
            <small>SMART SHOP MANAGER</small>
          </div>

          <div className="about-intro-content">
            <span className="section-label">{t.about.projectLabel}</span>

            <h2 className="section-title">
              {t.about.projectTitle}{" "}
              <span>{t.about.projectHighlight}</span>
            </h2>

            <p className="section-description">
              {t.about.projectDescription1}
            </p>

            <p className="section-description">
              {t.about.projectDescription2}
            </p>
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container grid-2">
          <div className="card about-value-card">
            <span className="feature-icon">◎</span>
            <span className="section-label">{t.about.purposeLabel}</span>
            <h2>{t.about.missionTitle}</h2>
            <p>{t.about.missionDescription}</p>
          </div>

          <div className="card about-value-card">
            <span className="feature-icon">✦</span>
            <span className="section-label">{t.about.directionLabel}</span>            <h2>{t.about.visionTitle}</h2>
            <p>{t.about.visionDescription}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container audience-section">
          <span className="section-label">{t.about.audienceLabel}</span>

          <h2 className="section-title">{t.about.audienceTitle}</h2>

          <p className="section-description">
            {t.about.audienceDescription}
          </p>

          <div className="audience-tags">
            <span>{t.about.audience1}</span>
            <span>{t.about.audience2}</span>
            <span>{t.about.audience3}</span>
            <span>{t.about.audience4}</span>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">{t.about.ctaLabel}</span>

            <h2>{t.about.ctaTitle}</h2>

            <p>{t.about.ctaDescription}</p>
          </div>

          <Link to="/features" className="btn btn-primary">
            {t.common.explore} ↗
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default AboutUs;
