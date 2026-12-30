
import { useLanguage } from "../context/LanguageContext";

function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-selector">
      <button
        type="button"
        className={language === "en" ? "language-option active" : "language-option"}
        onClick={() => setLanguage("en")}
      >
        EN
      </button>
      <span className="language-divider">/</span>
      <button
        type="button"
        className={language === "ta" ? "language-option active" : "language-option"}
        onClick={() => setLanguage("ta")}
      >
        தமிழ்
      </button>
    </div>
  );
}

export default LanguageSelector;
