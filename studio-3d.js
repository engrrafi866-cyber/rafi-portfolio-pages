/* 3D-studio animation: loader ring, particles, tilt, parallax, reveal.
   Visual only. Respects reduced motion; light on mobile. */
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mobile = window.matchMedia("(max-width: 720px)").matches;
  if (reduced) return;

  // Loader ring (brief, non-blocking)
  var loader = document.createElement("div");
  loader.className = "studio-loader";
  loader.setAttribute("aria-hidden", "true");
  loader.innerHTML = '<div class="ring"></div>';
  document.body.appendChild(loader);
  setTimeout(function () {
    loader.classList.add("done");
    setTimeout(function () { loader.remove(); }, 500);
  }, 650);

  // Floating particles (desktop only)
  if (!mobile) {
    for (var i = 0; i < 16; i++) {
      var p = document.createElement("span");
      p.className = "studio-particle";
      var s = 4 + Math.random() * 9;
      p.style.width = p.style.height = s + "px";
      p.style.left = Math.random() * 98 + "vw";
      p.style.top = Math.random() * 92 + "vh";
      p.style.setProperty("--dur", (6 + Math.random() * 7) + "s");
      p.style.animationDelay = (-Math.random() * 6) + "s";
      document.body.appendChild(p);
    }
  }

  // 3D tilt on cards + hero photo parallax (pointer, desktop)
  if (!mobile && window.matchMedia("(pointer: fine)").matches) {
    var tiltSel = ".home-button-card,.stat-card,.project-card,.video-card,.info-card,.contact-card,.education-card,.identity-photo";
    document.querySelectorAll(tiltSel).forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (x * 10).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
    var hero = document.querySelector(".identity-card");
    if (hero) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        hero.style.setProperty("--px", (((e.clientX - r.left) / r.width - 0.5) * -22) + "px");
        hero.style.setProperty("--py", (((e.clientY - r.top) / r.height - 0.5) * -14) + "px");
      });
    }
  }

  // Scroll reveal
  var targets = document.querySelectorAll(
    ".stat-card,.home-button-card,.info-card,.project-card,.contact-card,.education-card,.video-card,.page-heading,.identity-card"
  );
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("studio-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    targets.forEach(function (el) {
      if (el.closest(".cv-resume-document")) return;
      el.classList.add("studio-reveal");
      io.observe(el);
    });
    // Safety: reveal everything after 2.5s regardless
    setTimeout(function () {
      document.querySelectorAll(".studio-reveal").forEach(function (el) { el.classList.add("studio-in"); });
    }, 2500);
  }
})();
