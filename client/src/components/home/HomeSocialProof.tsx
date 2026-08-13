import { useTranslation } from "react-i18next";
import { AVATAR_COLORS } from "./constants";

export default function HomeSocialProof() {
  const { t } = useTranslation();
  const regions = t("home.socialProof.regions", { returnObjects: true }) as string[];

  return (
    <section id="social-proof" className="section social-proof-section">
      <div className="container">
        <p className="social-proof-text reveal-up">{t("home.socialProof.text")}</p>
        <div className="regions-row reveal-up">
          {regions.map((region, i) => (
            <div className="region-item" title={region} key={region}>
              <span
                className="avatar"
                style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
              >
                {region.charAt(0)}
              </span>
              <span>{region}</span>
            </div>
          ))}
        </div>
        <p className="social-proof-tagline reveal-up">
          <svg
            className="inline-arrow"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t("home.socialProof.tagline")}
        </p>
      </div>
    </section>
  );
}
