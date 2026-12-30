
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
            <span className="section-label">OUR PROJECT</span>
            <h2 className="section-title">Making retail management <span>more connected.</span></h2>
            <p className="section-description">Small retail businesses handle many everyday activities, including maintaining products, tracking stock, preparing bills and understanding sales. Smart Shop Manager brings these essential activities together through a single web application.</p>
            <p className="section-description">The project combines retail management features with multilingual AI assistance and machine learning-based demand forecasting.</p>
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container grid-2">
          <div className="card about-value-card">
            <span className="feature-icon">◎</span>
            <span className="section-label">01 / OUR PURPOSE</span>
            <h2>{t.about.missionTitle}</h2>
            <p>{t.about.missionDescription}</p>
          </div>

          <div className="card about-value-card">
            <span className="feature-icon">✦</span>
            <span className="section-label">02 / OUR DIRECTION</span>
            <h2>{t.about.visionTitle}</h2>
            <p>{t.about.visionDescription}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container audience-section">
          <span className="section-label">WHO IT IS FOR</span>
          <h2 className="section-title">{t.about.audienceTitle}</h2>
          <p className="section-description">{t.about.audienceDescription}</p>

          <div className="audience-tags">
            <span>Grocery Stores</span>
            <span>Provision Shops</span>
            <span>Vegetable Shops</span>
            <span>Local Retail Businesses</span>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">SMART RETAIL MANAGEMENT</span>
            <h2>Discover what Smart Shop Manager can do.</h2>
            <p>Explore our platform features and workflow.</p>
          </div>
          <Link to="/features" className="btn btn-primary">{t.common.explore} ↗</Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default AboutUs;
