
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/features", label: t.nav.features },
    { to: "/how-it-works", label: t.nav.howItWorks },
    { to: "/ai-assistant", label: t.nav.aiAssistant },
    { to: "/demand-forecasting", label: t.nav.forecasting },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-mark">SM</span>
              <span>{t.brand}</span>
            </Link>
            <p>{t.footer.description}</p>
          </div>

          <div className="footer-links">
            <h3>{t.footer.quickLinks}</h3>
            {links.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </div>

          <div className="footer-connect">
            <h3>{t.footer.connect}</h3>
            <p>Smart Shop Manager</p>
            <Link to="/contact">{t.nav.contact}</Link>
            <Link to="/login">{t.nav.login}</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Smart Shop Manager. {t.footer.rights}</p>
          <span>{t.tagline}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
