import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";

type HomeHeaderProps = {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

export default function HomeHeader({ menuOpen, onToggleMenu, onCloseMenu }: HomeHeaderProps) {
  const { t, i18n } = useTranslation();
  const { isAuthenticated } = useAuth();
  const lang = i18n.language?.startsWith("en") ? "en" : "pt";

  const setLang = (next: "pt" | "en") => {
    if (next === lang) return;
    i18n.changeLanguage(next);
    localStorage.setItem("natta_lang", next);
  };

  const navLinks = [
    { href: "#produto", label: t("home.nav.product"), type: "anchor" as const },
    { href: "/opportunities", label: t("home.nav.opportunities"), type: "route" as const },
    {
      href: isAuthenticated ? "/dashboard" : "#dashboard",
      label: t("home.nav.dashboard"),
      type: isAuthenticated ? ("route" as const) : ("anchor" as const),
    },
    { href: "#empresa", label: t("home.nav.company"), type: "anchor" as const },
  ];

  const tryHref = isAuthenticated ? "/opportunities" : "/signup";

  return (
    <header id="header" className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo" aria-label="NATTA home">
          <img src="/natta-logo-black.png" alt="NATTA" />
        </Link>
        <nav className="nav-desktop" aria-label="Main navigation">
          {navLinks.map((l) =>
            l.type === "route" ? (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ),
          )}
        </nav>
        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="Language selector">
            <button
              type="button"
              className={`lang-btn ${lang === "pt" ? "active" : ""}`}
              onClick={() => setLang("pt")}
            >
              PT
            </button>
            <span className="lang-divider">|</span>
            <button
              type="button"
              className={`lang-btn ${lang === "en" ? "active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
          <Link href={tryHref} className="btn btn-primary btn-sm header-cta">
            {t("home.nav.tryCta")}
          </Link>
          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? "open" : ""}`}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav className="nav-mobile" aria-label="Mobile navigation" hidden={!menuOpen}>
        {navLinks.map((l) =>
          l.type === "route" ? (
            <Link key={l.href} href={l.href} onClick={onCloseMenu}>
              {l.label}
            </Link>
          ) : (
            <a key={l.href} href={l.href} onClick={onCloseMenu}>
              {l.label}
            </a>
          ),
        )}
        <Link href={tryHref} className="btn btn-primary" onClick={onCloseMenu}>
          {t("home.nav.tryCta")}
        </Link>
      </nav>
    </header>
  );
}
