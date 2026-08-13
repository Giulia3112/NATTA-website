import { useEffect, type RefObject } from "react";

function revealInView(root: HTMLElement) {
  const elements = root.querySelectorAll<HTMLElement>(".reveal-up, .reveal-right");
  const vh = window.innerHeight || document.documentElement.clientHeight;

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const inView = rect.top < vh - 24 && rect.bottom > 24;
    if (inView) el.classList.add("visible");
  });
}

/** Scroll-reveal + sticky header shadow for the landing page. */
export function useLandingEffects(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    document.documentElement.classList.add("natta-landing-page");

    const header = root.querySelector<HTMLElement>("#header");
    const onScroll = () => {
      header?.classList.toggle("scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Reveal above-the-fold first, then enable hide-until-reveal for the rest
    revealInView(root);
    root.classList.add("js-reveal");

    const raf = requestAnimationFrame(() => revealInView(root));
    const failsafe = window.setTimeout(() => {
      root.querySelectorAll(".reveal-up, .reveal-right").forEach((el) => {
        el.classList.add("visible");
      });
    }, 1200);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10% 0px" },
    );

    root.querySelectorAll(".reveal-up, .reveal-right").forEach((el) => observer.observe(el));

    return () => {
      document.documentElement.classList.remove("natta-landing-page");
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, [rootRef]);
}
