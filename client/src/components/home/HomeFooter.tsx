import { Link } from "wouter";
import { useTranslation } from "react-i18next";

export default function HomeFooter() {
  const { t } = useTranslation();

  return (
    <footer id="empresa" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="logo">
            <img src="/natta-logo-black.png" alt="NATTA" />
          </span>
          <p>{t("home.footer.tagline")}</p>
        </div>
        <div className="footer-col">
          <h4>{t("home.footer.product")}</h4>
          <ul>
            <li>
              <Link href="/opportunities">{t("home.footer.links.opportunities")}</Link>
            </li>
            <li>
              <Link href="/dashboard">{t("home.footer.links.dashboard")}</Link>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t("home.footer.company")}</h4>
          <ul>
            <li>
              <Link href="/about">{t("home.footer.links.aboutUs")}</Link>
            </li>
            <li>
              <Link href="/faq">{t("home.footer.links.faq")}</Link>
            </li>
            <li>
              <a href="mailto:Contato@natta.pro">{t("home.footer.links.contact")}</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t("home.footer.legal")}</h4>
          <ul>
            <li>
              <Link href="/legal">{t("home.footer.links.privacy")}</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{t("home.footer.copyright")}</p>
      </div>
    </footer>
  );
}
