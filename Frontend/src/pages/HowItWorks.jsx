import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      number: "01",
      icon: "◉",
      title: t.how.step1,
      description: t.how.step1Desc,
    },
    {
      number: "02",
      icon: "▦",
      title: t.how.step2,
      description: t.how.step2Desc,
    },
    {
      number: "03",
      icon: "▤",
      title: t.how.step3,
      description: t.how.step3Desc,
    },
    {
      number: "04",
      icon: "▥",
      title: t.how.step4,
      description: t.how.step4Desc,
    },
    {
      number: "05",
      icon: "✦",
      title: t.how.step5,
      description: t.how.step5Desc,
    },
  ];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.how.eyebrow}</span>
          <h1 className="section-title">
            {t.how.title} <span>{t.how.highlight}</span>
          </h1>
          <p className="section-description">{t.how.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="steps-layout">
            <div className="steps-intro">
              <span className="section-label">{t.how.journey}</span>

              <h2 className="section-title">
                {t.how.journeyTitle} <span>{t.how.journeyHighlight}</span>
              </h2>

              <p className="section-description">{t.how.journeyDescription}</p>
            </div>

            <div className="steps-list">
              {steps.map((step) => (
                <div className="step-card" key={step.number}>
                  <div className="step-card-number">{step.number}</div>
                  <div className="step-card-icon">{step.icon}</div>
                  <div className="step-card-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <span className="step-card-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section workflow-summary">
        <div className="container">
          <div className="section-center">
            <span className="section-label">{t.how.flowLabel}</span>

            <h2 className="section-title">
              {t.how.flowTitle} <span>{t.how.flowHighlight}</span>
            </h2>
          </div>

          <div className="flow-line">
            <div>
              <span>01</span>
              <strong>{t.how.flow1}</strong>
            </div>
            <i>→</i>
            <div>
              <span>02</span>
              <strong>{t.how.flow2}</strong>
            </div>
            <i>→</i>
            <div>
              <span>03</span>
              <strong>{t.how.flow3}</strong>
            </div>
            <i>→</i>
            <div>
              <span>04</span>
              <strong>{t.how.flow4}</strong>
            </div>
            <i>→</i>
            <div>
              <span>05</span>
              <strong>{t.how.flow5}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">{t.how.exploreLabel}</span>

            <h2>{t.how.exploreTitle}</h2>

            <p>{t.how.exploreDescription}</p>
          </div>

          <Link to="/features" className="btn btn-primary">
            {t.common.explore} ↗
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default HowItWorks;
