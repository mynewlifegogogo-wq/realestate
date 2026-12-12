(() => {
  const targets = Array.from(
    document.querySelectorAll("[data-reveal], [data-hero-timeline]")
  );
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    targets.length === 0 ||
    prefersReducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.unobserve(entry.target);
        requestAnimationFrame(() => {
          if (prefersReducedMotion.matches) {
            entry.target.classList.add("is-revealed");
            entry.target.classList.add("is-timeline-active");
            return;
          }

          const stateClass = entry.target.hasAttribute("data-hero-timeline")
            ? "is-timeline-active"
            : "is-revealed";
          entry.target.classList.add(stateClass);
        });
      });
    },
    { threshold: 0.2 }
  );

  document.documentElement.classList.add("motion-ready");
  targets.forEach((target) => observer.observe(target));
})();
