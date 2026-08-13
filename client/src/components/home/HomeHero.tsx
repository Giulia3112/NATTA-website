import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/_core/hooks/useAuth";

export default function HomeHero() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const tryHref = isAuthenticated ? "/opportunities" : "/signup";

  return (
    <section id="hero" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-content reveal-up">
          <h1
            className="hero-title"
            dangerouslySetInnerHTML={{ __html: t("home.hero.titleHtml") }}
          />
          <p className="hero-subtitle">{t("home.hero.subtitle")}</p>
          <div className="hero-ctas">
            <Link href={tryHref} className="btn btn-primary">
              {t("home.hero.tryCta")}
            </Link>
            <Link href="/opportunities" className="btn btn-secondary">
              {t("home.hero.exploreCta")}
            </Link>
          </div>
          <div className="app-badge app-badge-hero">
            <span className="badge-dot" />
            <span className="app-badge-main">{t("home.hero.appBadgeMain")}</span>
            <span className="app-badge-emphasis">{t("home.hero.appBadgeEmphasis")}</span>
          </div>
        </div>
        <HeroMockup />
      </div>
    </section>
  );
}

function HeroMockup() {
  const { t } = useTranslation();

  return (
    <div className="hero-mockup reveal-right">
      <div className="mockup-glow" />
      <div className="floating-card card-submitted">
        <span className="status-dot green" />
        {t("home.hero.mockup.submitted")}
      </div>
      <div className="floating-card card-deadline">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
          <path
            d="M3 10h18M8 2v4M16 2v4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        {t("home.hero.mockup.deadline")}
      </div>
      <div className="phone-mockup">
        <img
          src="/modal-new-phone.png"
          alt="NATTA mobile app"
          className="phone-mockup-img"
          width={403}
          height={827}
          decoding="async"
        />
      </div>
      <svg className="hand-arrow" viewBox="0 0 120 80" fill="none" aria-hidden="true">
        <path
          d="M10 60 Q40 20 80 30 T110 15"
          stroke="#2E5FFE"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M100 10 L110 15 L105 25"
          stroke="#2E5FFE"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.5"
        />
      </svg>
      <div className="sketch-star star-1">✦</div>
      <div className="sketch-star star-2">★</div>
    </div>
  );
}
