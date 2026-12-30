
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function Features() {
  const { t } = useLanguage();

  const features = [
    { icon: "▦", title: t.features.inventory, description: t.features.inventoryDesc, number: "01" },
    { icon: "▤", title: t.features.billing, description: t.features.billingDesc, number: "02" },
    { icon: "◈", title: t.features.invoices, description: t.features.invoicesDesc, number: "03" },
    { icon: "↻", title: t.features.stock, description: t.features.stockDesc, number: "04" },
    { icon: "▥", title: t.features.analytics, description: t.features.analyticsDesc, number: "05" },
    { icon: "✦", title: t.features.assistant, description: t.features.assistantDesc, number: "06" },
    { icon: "⌁", title: t.features.forecasting, description: t.features.forecastingDesc, number: "07" },
    { icon: "文", title: t.features.multilingual, description: t.features.multilingualDesc, number: "08" }
  ];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.features.eyebrow}</span>
          <h1 className="section-title">{t.features.title} <span>{t.features.highlight}</span></h1>
          <p className="section-description">{t.features.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-4 feature-page-grid">
            {features.map((feature) => (
              <div className="card feature-detail-card" key={feature.number}>
                <div className="feature-detail-top">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="detail-line"></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section feature-highlight-section">
        <div className="container highlight-grid">
          <div>
            <span className="section-label">ONE PLATFORM</span>
            <h2 className="section-title">Connected tools for <span>everyday retail.</span></h2>
            <p className="section-description">Bring product management, billing, stock updates and business insights together instead of managing them through separate tools.</p>
          </div>
          <div className="highlight-points">
            <div><span>01</span><p>Keep product and inventory information organised.</p></div>
            <div><span>02</span><p>Record sales and keep stock information updated.</p></div>
            <div><span>03</span><p>Understand business performance through analytics.</p></div>
            <div><span>04</span><p>Use AI assistance and forecasting for additional insights.</p></div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">EXPLORE THE WORKFLOW</span>
            <h2>See how everything works together.</h2>
            <p>Discover the workflow behind Smart Shop Manager.</p>
          </div>
          <Link to="/how-it-works" className="btn btn-primary">{t.common.learnMore} ↗</Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default Features;
