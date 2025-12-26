import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollReveal() {
  const location = useLocation();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect users who prefer reduced motion
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Make elements visible immediately
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        el.classList.add("in-view");
      });
      return;
    }

    // cleanup previous observer if exists
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add("in-view");
            // unobserve to avoid retriggering
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );

    observerRef.current = observer;

    // Observe any current reveal elements
    const observeAll = () => {
      const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in-view)");
      els.forEach((el) => observer.observe(el));
    };

    // Small timeout to allow React to mount route content before querying DOM
    const t = window.setTimeout(observeAll, 40);

    return () => {
      window.clearTimeout(t);
      observer.disconnect();
      observerRef.current = null;
    };
    // Re-run whenever the location changes so newly-mounted route elements are observed
  }, [location.pathname]);

  return null;
}
