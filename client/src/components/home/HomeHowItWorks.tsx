import { useTranslation } from "react-i18next";

type Step = { num: string; title: string; text: string };

export default function HomeHowItWorks() {
  const { t } = useTranslation();
  const steps = t("home.howItWorks.steps", { returnObjects: true }) as Step[];

  return (
    <section id="oportunidades" className="section how-section">
      <div className="container">
        <h2 className="section-title reveal-up">{t("home.howItWorks.title")}</h2>
        <div className="steps-wrapper">
          <svg
            className="steps-curve"
            viewBox="0 0 800 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M50 80 Q200 20 400 60 T750 40"
              stroke="#2E5FFE"
              strokeWidth="3"
              strokeDasharray="8 6"
              fill="none"
              opacity="0.4"
            />
          </svg>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <div
                className="step-card reveal-up"
                key={step.num}
                style={{ ["--delay" as string]: `${i * 0.15}s` }}
              >
                <span className="step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
