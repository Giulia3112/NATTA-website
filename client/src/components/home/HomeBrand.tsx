import { useTranslation } from "react-i18next";

export default function HomeBrand() {
  const { t } = useTranslation();
  const badges = t("home.brand.badges", { returnObjects: true }) as string[];

  return (
    <section id="sobre" className="section brand-section">
      <div className="container brand-inner">
        <h2 className="brand-title reveal-up">{t("home.brand.title")}</h2>
        <p className="brand-subtitle reveal-up">{t("home.brand.subtitle")}</p>
        <div className="brand-badges reveal-up">
          {badges.map((b, i) => (
            <span className="brand-badge" key={b} style={{ ["--i" as string]: i }}>
              {b}
            </span>
          ))}
        </div>
        <div className="brand-decorations" aria-hidden="true">
          <span className="deco-circle" />
          <span className="deco-scribble">~~~</span>
          <span className="deco-star">✦</span>
        </div>
      </div>
    </section>
  );
}
