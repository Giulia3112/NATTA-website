import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLandingEffects } from "@/hooks/useLandingEffects";
import HomeHeader from "@/components/home/HomeHeader";
import HomeHero from "@/components/home/HomeHero";
import HomeSocialProof from "@/components/home/HomeSocialProof";
import HomePlatform from "@/components/home/HomePlatform";
import HomeHowItWorks from "@/components/home/HomeHowItWorks";
import HomeBrand from "@/components/home/HomeBrand";
import HomeColleagues from "@/components/home/HomeColleagues";
import HomeFinalCta from "@/components/home/HomeFinalCta";
import HomeFooter from "@/components/home/HomeFooter";
import "@/styles/landing.css";

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  useLandingEffects(rootRef);

  useEffect(() => {
    const title = t("home.meta.title");
    const description = t("home.meta.description");
    document.title = title;

    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.setAttribute("content", t("home.meta.ogTitle"));
    if (ogDesc) ogDesc.setAttribute("content", t("home.meta.ogDescription"));

    document.documentElement.lang = i18n.language?.startsWith("en") ? "en" : "pt-BR";
  }, [t, i18n.language]);

  return (
    <div className="natta-landing" ref={rootRef}>
      <HomeHeader
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((v) => !v)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <main>
        <HomeHero />
        <HomeSocialProof />
        <HomePlatform />
        <HomeHowItWorks />
        <HomeBrand />
        <HomeColleagues />
        <HomeFinalCta />
      </main>
      <HomeFooter />
    </div>
  );
}
