(() => {
  "use strict";
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = currentYear;
  });

  const motionPreference = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  if (!motionPreference?.matches && "IntersectionObserver" in window && "MutationObserver" in window) {
    const revealSelector = [
      ".site-main .hero-copy",
      ".site-main .hero-portrait",
      ".site-main .section-heading",
      ".site-main .category-grid > .category-card",
      ".site-main .page-heading",
      ".site-main .page-content > .prose-section",
      ".site-main .page-content > .info-card",
      ".site-main .page-content > .two-column-grid > *",
      ".site-main .project-grid > .project-card",
      ".site-main .education-card",
      ".site-main .project-card",
      ".site-main .skill-item",
      ".site-main .skill-chip",
      ".site-main .cv-actions",
      ".site-main .cv-resume-document",
      ".site-main .cv-resume-header",
      ".site-main .cv-card",
      ".site-main .cv-entry",
      ".site-main .cv-profile-photo",
      ".site-main .cv-document-footer",
      ".site-main .privacy-note",
      ".site-main .contact-socials .social-link",
      ".site-footer"
    ].join(", ");
    const registered = new WeakSet();
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        element.classList.add("is-revealed");
        observer.unobserve(element);
        window.setTimeout(() => element.style.removeProperty("--site-reveal-delay"), 1000);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    const collectRevealTargets = (node) => {
      if (!node || typeof node.querySelectorAll !== "function") return;
      const targets = [];
      if (node.nodeType === 1 && node.matches(revealSelector)) targets.push(node);
      targets.push(...node.querySelectorAll(revealSelector));
      targets.forEach((element) => {
        if (registered.has(element)) return;
        registered.add(element);
        const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
        const siblingIndex = Math.max(0, siblings.indexOf(element));
        element.dataset.siteReveal = "";
        element.style.setProperty("--site-reveal-delay", `${(siblingIndex % 4) * 65}ms`);
        revealObserver.observe(element);
      });
    };

    const pageRoot = document.body;
    collectRevealTargets(pageRoot);
    document.documentElement.classList.add("motion-ready");
    // Never leave content hidden if a slow host or browser delays an observer callback.
    window.setTimeout(() => {
      document.querySelectorAll("[data-site-reveal]:not(.is-revealed)").forEach((element) => {
        element.classList.add("is-revealed");
        element.style.removeProperty("--site-reveal-delay");
      });
    }, 1400);
    const routeObserver = new MutationObserver((changes) => {
      changes.forEach((change) => {
        change.addedNodes.forEach(collectRevealTargets);
      });
    });
    routeObserver.observe(pageRoot, { childList: true, subtree: true });
  }

  const mobileMenu = document.querySelector("[data-mobile-menu]");
  if (mobileMenu) {
    const mobileLinks = mobileMenu.querySelectorAll(".mobile-nav a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.open = false;
      });
    });
  }
})();
