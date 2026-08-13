import { Link } from "wouter";
import { useTranslation } from "react-i18next";

export default function HomePlatform() {
  const { t } = useTranslation();
  const webFeatures = t("home.platform.web.features", { returnObjects: true }) as string[];
  const appFeatures = t("home.platform.app.features", { returnObjects: true }) as string[];

  return (
    <section id="produto" className="section platform-section">
      <div className="container platform-grid">
        <article className="platform-card platform-web reveal-up">
          <div className="card-label">🌐 Website</div>
          <h2>{t("home.platform.web.title")}</h2>
          <p>{t("home.platform.web.text")}</p>
          <div className="feature-pills">
            {webFeatures.map((f) => (
              <span className="feature-pill" key={f}>
                {f}
              </span>
            ))}
          </div>
          <div className="platform-visual web-visual">
            <div className="mini-dashboard">
              <div className="dash-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="dash-rows">
                <div className="dash-row active">
                  <span className="dot" /> Opportunity saved
                </div>
                <div className="dash-row">
                  <span className="dot" /> Application in progress
                </div>
                <div className="dash-row">
                  <span className="dot" /> Documents organized
                </div>
              </div>
            </div>
          </div>
          <Link href="/opportunities" className="btn btn-primary">
            {t("home.platform.web.cta")}
          </Link>
        </article>

        <article className="platform-card platform-app reveal-up" style={{ ["--delay" as string]: "0.15s" }}>
          <div className="card-label coming-soon">📱 App</div>
          <h2>{t("home.platform.app.title")}</h2>
          <p>{t("home.platform.app.text")}</p>
          <div className="feature-pills">
            {appFeatures.map((f) => (
              <span className="feature-pill" key={f}>
                {f}
              </span>
            ))}
          </div>
          <div className="platform-visual app-visual">
            <div className="ai-tool-card">
              <span className="ai-spark">✨</span>
              <span>AI Assistant</span>
            </div>
            <div className="ai-tool-card offset">
              <span>📝 Essay prep</span>
            </div>
            <div className="ai-tool-card offset-2">
              <span>🎯 Interview prep</span>
            </div>
          </div>
          <div className="app-soon-badge">{t("home.platform.app.badge")}</div>
        </article>
      </div>
    </section>
  );
}
