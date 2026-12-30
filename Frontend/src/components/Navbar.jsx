
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import LanguageSelector from "./LanguageSelector";

function Navbar() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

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
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="brand">
          <span className="brand-mark">SM</span>
          <span>{t.brand}</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageSelector />
          <Link to="/login" className="nav-login">{t.nav.login}</Link>
          <Link to="/signup" className="btn btn-primary nav-signup">{t.nav.signup}</Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
