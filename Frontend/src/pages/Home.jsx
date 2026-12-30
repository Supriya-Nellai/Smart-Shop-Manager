
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function Home() {
  const { t } = useLanguage();

  const features = [
    { icon: "▦", title: t.features.inventory, description: t.features.inventoryDesc, link: "/features" },
    { icon: "▤", title: t.features.billing, description: t.features.billingDesc, link: "/features" },
    { icon: "◈", title: t.features.analytics, description: t.features.analyticsDesc, link: "/features" },
    { icon: "✦", title: t.features.assistant, description: t.features.assistantDesc, link: "/ai-assistant" }
  ];

  const steps = [
    { number: "01", title: t.how.step1, description: t.how.step1Desc },
    { number: "02", title: t.how.step2, description: t.how.step2Desc },
    { number: "03", title: t.how.step3, description: t.how.step3Desc },
    { number: "04", title: t.how.step4, description: t.how.step4Desc }
  ];

  return (
    <SiteLayout>
      <section className="home-hero">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="container hero-grid">
          <div className="hero-content">
            <span className="section-label">{t.home.eyebrow}</span>
            <h1>
              {t.home.title}
              <span>{t.home.highlight}</span>
            </h1>
            <p className="hero-description">{t.home.description}</p>

            <div className="hero-actions">
              <Link to="/features" className="btn btn-primary">
                {t.home.primaryButton} <span>↗</span>
              </Link>
              <Link to="/how-it-works" className="btn btn-outline">
                {t.home.secondaryButton}
              </Link>
            </div>

            <div className="hero-trust">
              <span className="trust-dot"></span>
              {t.home.trusted}
            </div>
          </div>

          <div className="hero-visual">
            <div className="dashboard-window">
              <div className="window-top">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>SMART SHOP DASHBOARD</span>
              </div>

              <div className="dashboard-preview">
                <div className="preview-heading">
                  <div>
                    <span>BUSINESS OVERVIEW</span>
                    <h3>Dashboard</h3>
                  </div>
                  <div className="preview-date">Today</div>
                </div>

                <div className="preview-stats">
                  <div className="preview-stat">
                    <span>Total Sales</span>
                    <strong>₹24,850</strong>
                    <small>Daily overview</small>
                  </div>
                  <div className="preview-stat">
                    <span>Products</span>
                    <strong>248</strong>
                    <small>Product catalogue</small>
                  </div>
                </div>

                <div className="preview-chart">
                  <div className="chart-heading">
                    <span>Sales Overview</span>
                    <span>Weekly</span>
                  </div>
                  <div className="chart-bars">
                    {[38, 65, 48, 82, 56, 94, 72].map((height, index) => (
                      <div className="chart-bar-wrap" key={index}>
                        <div className="chart-bar" style={{ height: `${height}%` }}></div>
                      </div>
                    ))}
                  </div>
                  <div className="chart-days">
                    <span>M</span>
                    <span>T</span>
                    <span>W</span>
                    <span>T</span>
                    <span>F</span>
                    <span>S</span>
                    <span>S</span>
                  </div>
                </div>

                <div className="preview-bottom">
                  <div className="preview-indicator"></div>
                  <span>Inventory management</span>
                  <strong>Active</strong>
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <span className="floating-icon">✦</span>
              <div>
                <strong>AI Powered</strong>
                <small>Business insights</small>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <span className="floating-icon">↗</span>
              <div>
                <strong>Smart Forecasts</strong>
                <small>Plan your stock</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-intro">
        <div className="container">
          <div className="section-center">
            <span className="section-label">{t.home.eyebrow}</span>
            <h2 className="section-title">{t.home.problemTitle}</h2>
            <p className="section-description">{t.home.problemDescription}</p>
          </div>

          <div className="intro-strip">
            <div>
              <strong>01</strong>
              <span>{t.home.problemDescription1}</span>
            </div>
            <div>
              <strong>02</strong>
              <span>{t.home.problemDescription2}</span>
            </div>
            <div>
              <strong>03</strong>
              <span>{t.home.problemDescription3}</span>
            </div>
            <div>
              <strong>04</strong>
              <span>{t.home.problemDescription4}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-features">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="section-label">{t.home.platformLabel}</span>
              <h2 className="section-title">{t.home.featureTitle}</h2>
              <p className="section-description">{t.home.featureDescription}</p>
            </div>
            <Link to="/features" className="text-link">{t.common.explore} ↗</Link>
          </div>

          <div className="grid-4 home-feature-grid">
            {features.map((feature, index) => (
              <Link to={feature.link} className="card feature-card" key={index}>
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-number">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="card-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section workflow-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">{t.home.workflow}</span>
            <h2 className="section-title">{t.home.workflowTitle}</h2>
            <p className="section-description">{t.home.workflowDescription}</p>
          </div>

          <div className="workflow-grid">
            {steps.map((step) => (
              <div className="workflow-item" key={step.number}>
                <span className="workflow-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

          <div className="center-action">
            <Link to="/how-it-works" className="btn btn-outline">{t.common.learnMore} ↗</Link>
          </div>
        </div>
      </section>

      <section className="section home-ai-section">
        <div className="container ai-home-grid">
          <div>
            <span className="section-label">{t.home.ai}</span>
            <h2 className="section-title">{t.home.aiTitle}</h2>
            <p className="section-description">{t.home.aiDescription}</p>
            <Link to="/ai-assistant" className="btn btn-primary home-section-button">{t.common.explore} ↗</Link>
          </div>

          <div className="ai-preview card">
            <div className="ai-preview-top">
              <span className="ai-avatar">✦</span>
              <div>
                <strong>Smart Assistant</strong>
                <small>Business intelligence</small>
              </div>
              <span className="online-dot"></span>
            </div>
            <div className="chat-message user-message">Which products are running low?</div>
            <div className="chat-message assistant-message">I can help you identify products with low stock using your shop inventory data.</div>
            <div className="chat-input-preview">
              <span>Ask your business anything...</span>
              <span className="send-icon">↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section forecast-home-section">
        <div className="container forecast-home-content">
          <span className="section-label">{t.home.forecast}</span>
          <h2 className="section-title">{t.home.forecastTitle}</h2>
          <p className="section-description">{t.home.forecastDescription}</p>
          <Link to="/demand-forecasting" className="btn btn-primary home-section-button">{t.common.learnMore} ↗</Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">{t.home.cta}</span>
            <h2>{t.home.ctaTitle}</h2>
            <p>{t.home.ctaDescription}</p>
          </div>
          <Link to="/features" className="btn btn-primary">{t.common.getStarted} ↗</Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default Home;
