import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/_core/hooks/useAuth";
import { AVATAR_COLORS } from "./constants";

type Activity = { user: string; action: string; time: string };

export default function HomeColleagues() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const activities = t("home.colleagues.activities", { returnObjects: true }) as Activity[];
  const tryHref = isAuthenticated ? "/opportunities" : "/signup";

  return (
    <section id="dashboard" className="section colleagues-section">
      <div className="container">
        <div className="colleagues-header reveal-up">
          <h2 className="colleagues-title">{t("home.colleagues.title")}</h2>
          <p className="colleagues-title-large">{t("home.colleagues.titleLarge")}</p>
        </div>
        <div className="activities-grid">
          {activities.map((a, i) => (
            <div
              className="activity-card reveal-up"
              key={`${a.user}-${a.time}`}
              style={{ ["--delay" as string]: `${i * 0.1}s` }}
            >
              <span
                className="avatar"
                style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
              >
                {a.user.charAt(0)}
              </span>
              <div className="activity-content">
                <strong>{a.user}</strong>
                <p>{a.action}</p>
              </div>
              <span className="activity-time">{a.time}</span>
            </div>
          ))}
        </div>
        <div className="colleagues-cta reveal-up">
          <Link href={tryHref} className="btn btn-primary btn-lg">
            {t("home.colleagues.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
