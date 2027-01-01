import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function AIAssistant() {
  const { t } = useLanguage();

  const questions = [
    t.ai.example1,
    t.ai.example2,
    t.ai.example3,
    t.ai.example4,
  ];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.ai.eyebrow}</span>
          <h1 className="section-title">
            {t.ai.title} <span>{t.ai.highlight}</span>
          </h1>
          <p className="section-description">{t.ai.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container ai-page-grid">
          <div className="ai-page-content">
            <span className="section-label">{t.ai.companion}</span>

            <h2 className="section-title">
              {t.ai.contentTitle} <span>{t.ai.contentHighlight}</span>
            </h2>

            <p className="section-description">{t.ai.contentDescription}</p>

            <div className="ai-benefits">
              <div>
                <span>✓</span> {t.ai.benefit1}
              </div>
              <div>
                <span>✓</span> {t.ai.benefit2}
              </div>
              <div>
                <span>✓</span> {t.ai.benefit3}
              </div>
              <div>
                <span>✓</span> {t.ai.benefit4}
              </div>
            </div>
          </div>

          <div className="ai-demo-header">
            <div className="ai-avatar large">✦</div>
            <div>
              <h3>{t.ai.assistantName}</h3>
              <p>{t.ai.assistantSubtitle}</p>
            </div>
            <span className="online-dot"></span>
          </div>

          <div className="ai-demo-body">
            <div className="assistant-welcome">
              <span className="ai-avatar">✦</span>
              <p>{t.ai.welcome}</p>
            </div>

            <span className="question-label">{t.ai.exampleTitle}</span>

            {questions.map((question, index) => (
              <div className="suggested-question" key={index}>
                <span>↗</span>
                {question}
              </div>
            ))}
          </div>

          <div className="ai-demo-input">
            <span>{t.ai.inputPlaceholder}</span>
            <span className="send-icon">↗</span>
          </div>
        </div>
      </section>

      <section className="section ai-explanation-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">{t.ai.helpLabel}</span>

            <h2 className="section-title">
              {t.ai.helpTitle} <span>{t.ai.helpHighlight}</span>
            </h2>
          </div>

          <div className="grid-3">
            <div className="card explanation-card">
              <span className="feature-icon">01</span>
              <h3>{t.ai.card1Title}</h3>
              <p>{t.ai.card1Description}</p>
            </div>

            <div className="card explanation-card">
              <span className="feature-icon">02</span>
              <h3>{t.ai.card2Title}</h3>
              <p>{t.ai.card2Description}</p>
            </div>

            <div className="card explanation-card">
              <span className="feature-icon">03</span>
              <h3>{t.ai.card3Title}</h3>
              <p>{t.ai.card3Description}</p>
            </div>
          </div>

          <p className="ai-disclaimer">{t.ai.note}</p>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">{t.ai.ctaLabel}</span>
            <h2>{t.ai.ctaTitle}</h2>
            <p>{t.ai.ctaDescription}</p>
          </div>

          <Link to="/features" className="btn btn-primary">
            {t.common.explore} ↗
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default AIAssistant;
