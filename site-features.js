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

  /* ---- Premium interactions: progress, spotlight, counters ---- */
  const reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  // Scroll progress bar + back-to-top button
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);
  const toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "back-to-top";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });
  document.body.appendChild(toTop);
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      progress.style.transform = `scaleX(${ratio})`;
      toTop.classList.toggle("is-visible", window.scrollY > 560);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!reducedMotion) {
    // Animated counters for hero stats
    const counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const decimals = parseInt(el.dataset.decimals || "0", 10);
          const suffix = el.dataset.suffix || "";
          const duration = 1400;
          const start = performance.now();
          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = (target * eased).toFixed(decimals) + suffix;
            if (t < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      counters.forEach((el) => counterObserver.observe(el));
    }

    // Spotlight glow that follows the pointer on glass cards
    if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
      let spotlightCard = null;
      let spotlightRect = null;
      let spotlightFrame = 0;
      let lastPointer = null;
      document.addEventListener("pointermove", (event) => {
        lastPointer = event;
        if (spotlightFrame) return;
        spotlightFrame = window.requestAnimationFrame(() => {
          spotlightFrame = 0;
          const ev = lastPointer;
          if (!ev) return;
          const card = ev.target.closest
            ? ev.target.closest(".category-card, .project-card, .education-card, .info-card")
            : null;
          if (!card) { spotlightCard = null; spotlightRect = null; return; }
          if (card !== spotlightCard) {
            spotlightCard = card;
            spotlightRect = card.getBoundingClientRect();
          }
          const rect = spotlightRect;
          card.style.setProperty("--mx", `${((ev.clientX - rect.left) / rect.width) * 100}%`);
          card.style.setProperty("--my", `${((ev.clientY - rect.top) / rect.height) * 100}%`);
        });
      }, { passive: true });
    }
  }

  /* ---- Organization: mark the current page in every nav ---- */
  const normalizePath = (value) => {
    let path = value.replace(/^\/rafi-portfolio(?=\/|$)/, "");
    if (!path.endsWith("/")) path += "/";
    return path;
  };
  const currentPath = normalizePath(window.location.pathname);
  document
    .querySelectorAll(".desktop-nav a, .menu-popover a, .mobile-nav a, .footer-links a")
    .forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.includes("#")) return;
      if (normalizePath(new URL(href, window.location.origin).pathname) === currentPath) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
})();
