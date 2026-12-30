
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SiteLayout from "../components/SiteLayout";

function AIAssistant() {
  const { t } = useLanguage();

  const questions = [
    t.ai.example1,
    t.ai.example2,
    t.ai.example3,
    t.ai.example4
  ];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.ai.eyebrow}</span>
          <h1 className="section-title">{t.ai.title} <span>{t.ai.highlight}</span></h1>
          <p className="section-description">{t.ai.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container ai-page-grid">
          <div className="ai-page-content">
            <span className="section-label">YOUR DIGITAL BUSINESS COMPANION</span>
            <h2 className="section-title">Business information, <span>made easier to understand.</span></h2>
            <p className="section-description">The AI assistant is designed to understand supported business questions and use relevant shop information to provide useful answers.</p>

            <div className="ai-benefits">
              <div><span>✓</span> English and Tamil questions</div>
              <div><span>✓</span> Natural language interaction</div>
              <div><span>✓</span> Product and inventory information</div>
              <div><span>✓</span> Sales-related business questions</div>
            </div>
          </div>

          <div className="ai-demo card">
            <div className="ai-demo-header">
              <div className="ai-avatar large">✦</div>
              <div>
                <h3>Smart Assistant</h3>
                <p>Business information assistant</p>
              </div>
              <span className="online-dot"></span>
            </div>

            <div className="ai-demo-body">
              <div className="assistant-welcome">
                <span className="ai-avatar">✦</span>
                <p>Hello! You can ask questions about your shop's products, stock and sales.</p>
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
              <span>Ask a business question...</span>
              <span className="send-icon">↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section ai-explanation-section">
        <div className="container">
          <div className="section-center">
            <span className="section-label">HOW IT HELPS</span>
            <h2 className="section-title">From questions to <span>useful insights.</span></h2>
          </div>

          <div className="grid-3">
            <div className="card explanation-card">
              <span className="feature-icon">01</span>
              <h3>Ask naturally</h3>
              <p>Enter a supported question in English or Tamil instead of navigating through multiple records.</p>
            </div>
            <div className="card explanation-card">
              <span className="feature-icon">02</span>
              <h3>Use shop information</h3>
              <p>The system is designed to retrieve relevant information from the authorised shop database.</p>
            </div>
            <div className="card explanation-card">
              <span className="feature-icon">03</span>
              <h3>Understand the answer</h3>
              <p>Receive a clear response that helps you understand your business information.</p>
            </div>
          </div>

          <p className="ai-disclaimer">{t.ai.note}</p>
        </div>
      </section>

      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">SMARTER BUSINESS SUPPORT</span>
            <h2>Explore all Smart Shop Manager features.</h2>
            <p>Discover the tools that support everyday shop operations.</p>
          </div>
          <Link to="/features" className="btn btn-primary">{t.common.explore} ↗</Link>
        </div>
      </section>
    </SiteLayout>
  );
}

export default AIAssistant;
