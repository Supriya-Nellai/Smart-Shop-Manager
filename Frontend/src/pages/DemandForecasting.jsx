
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function DemandForecasting() {
  const { t } = useLanguage();

  const points = [
    t.forecasting.point1,
    t.forecasting.point2,
    t.forecasting.point3,
    t.forecasting.point4
  ];

  const bars = [35, 55, 43, 68, 58, 82, 72, 94, 77, 100, 86, 91];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.forecasting.eyebrow}</span>
          <h1 className="section-title">{t.forecasting.title} <span>{t.forecasting.highlight}</span></h1>
          <p className="section-description">{t.forecasting.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container forecasting-grid">

          <div>
            <span className="section-label">
              {t.forecasting.predictiveLabel}
            </span>

            <h2 className="section-title">
              {t.forecasting.sectionTitle}
            </h2>

            <p className="section-description">
              {t.forecasting.sectionDescription}
            </p>

            <div className="forecast-points">
              {points.map((point, index) => (
                <div key={index}>
                  <span>0{index + 1}</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="section-label">
              {t.forecasting.predictiveLabel}
            </span>

            <h2 className="section-title">
              {t.forecasting.sectionTitle}
            </h2>

            <p className="section-description">
              {t.forecasting.sectionDescription}
            </p>

            <div className="forecast-points">
              {points.map((point, index) => (
                <div key={index}>
                  <span>0{index + 1}</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
          </div>
      </section>

      <section className="section forecasting-process">
        <div className="container">
          <div className="section-center">
            <span className="section-label">
              {t.forecasting.processLabel}
            </span>

            <h2 className="section-title">
              {t.forecasting.processTitle}{" "}
              <span>{t.forecasting.processHighlight}</span>
            </h2>
          </div>

          <div className="grid-3">
            <div className="card explanation-card">
              <span className="feature-icon">01</span>
              <h3>{t.forecasting.card1Title}</h3>
              <p>{t.forecasting.card1Description}</p>
            </div>

            <div className="card explanation-card">
              <span className="feature-icon">02</span>
              <h3>{t.forecasting.card2Title}</h3>
              <p>{t.forecasting.card2Description}</p>
            </div>

            <div className="card explanation-card">
              <span className="feature-icon">03</span>
              <h3>{t.forecasting.card3Title}</h3>
              <p>{t.forecasting.card3Description}</p>
            </div>
          </div>

          <p className="ai-disclaimer">
            {t.forecasting.note}
          </p>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">
              {t.forecasting.ctaLabel}
            </span>

            <h2>{t.forecasting.ctaTitle}</h2>

            <p>{t.forecasting.ctaDescription}</p>
          </div>

          <Link to="/features" className="btn btn-primary">
            {t.common.explore} ↗
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default DemandForecasting;
