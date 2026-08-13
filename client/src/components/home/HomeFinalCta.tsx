import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/_core/hooks/useAuth";

export default function HomeFinalCta() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const tryHref = isAuthenticated ? "/opportunities" : "/signup";

  return (
    <section id="cta" className="section final-cta-section">
      <div className="container final-cta-inner">
        <div className="final-cta-graphic reveal-up" aria-hidden="true">
          <div className="cta-blob" />
          <svg className="cta-arrow" viewBox="0 0 100 60" fill="none">
            <path
              d="M5 45 Q35 10 65 25 T95 15"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
        <div className="final-cta-content reveal-up">
          <h2>{t("home.finalCta.title")}</h2>
          <p className="final-subtitle">{t("home.finalCta.subtitle")}</p>
          <div className="hero-ctas">
            <Link href={tryHref} className="btn btn-primary btn-lg">
              {t("home.finalCta.tryCta")}
            </Link>
            <Link href="/opportunities" className="btn btn-secondary btn-lg">
              {t("home.finalCta.findCta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
