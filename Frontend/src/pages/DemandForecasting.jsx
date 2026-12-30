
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
            <span className="section-label">PREDICTIVE BUSINESS INSIGHTS</span>
            <h2 className="section-title">{t.forecasting.sectionTitle}</h2>
            <p className="section-description">{t.forecasting.sectionDescription}</p>

            <div className="forecast-points">
              {points.map((point, index) => (
                <div key={index}>
                  <span>0{index + 1}</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="forecast-visual card">
            <div className="forecast-visual-header">
              <div>
                <span>FORECAST OVERVIEW</span>
                <h3>Demand Trends</h3>
              </div>
              <span className="forecast-tag">ML INSIGHTS</span>
            </div>

            <div className="forecast-chart">
              <div className="forecast-y-labels">
                <span>High</span>
                <span>Medium</span>
                <span>Low</span>
              </div>
              <div className="forecast-bars">
                {bars.map((height, index) => (
                  <div className="forecast-bar-wrap" key={index}>
                    <div className={index > 7 ? "forecast-bar predicted" : "forecast-bar"} style={{ height: `${height}%` }}></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="forecast-legend">
              <span><i></i> Historical pattern</span>
              <span><i></i> Forecast illustration</span>
            </div>
            <p className="forecast-caption">Illustrative chart for demonstrating the forecasting concept.</p>
          </div>
        </div>
      </section>

      <section className="section forecasting-process">
        <div className="container">
          <div className="section-center">
            <span className="section-label">THE FORECASTING PROCESS</span>
            <h2 className="section-title">Turning sales history into <span>future estimates.</span></h2>
          </div>

          <div className="grid-3">
            <div className="card explanation-card">
              <span className="feature-icon">01</span>
              <h3>Historical Data</h3>
              <p>Past sales records provide the information used to study product demand patterns.</p>
            </div>
            <div className="card explanation-card">
              <span className="feature-icon">02</span>
              <h3>Machine Learning</h3>
              <p>Trained forecasting models analyse historical patterns and generate demand estimates.</p>
            </div>
            <div className="card explanation-card">
              <span className="feature-icon">03</span>
              <h3>Stock Planning</h3>
              <p>Forecast estimates can support decisions about future product purchases and stock levels.</p>
            </div>
          </div>

          <p className="ai-disclaimer">{t.forecasting.note}</p>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">INTELLIGENT RETAIL MANAGEMENT</span>
            <h2>Explore the complete platform.</h2>
            <p>Discover how inventory, billing and insights work together.</p>
          </div>
          <Link to="/features" className="btn btn-primary">{t.common.explore} ↗</Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default DemandForecasting;
