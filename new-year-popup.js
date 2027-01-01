/* Happy New Year 2027 popup — shows on every homepage load/refresh on the homepage.
   Only the picture and X close button are visible. Dismiss with X, backdrop click, Esc, wheel or touch. */
(function () {

  // Homepage only: "/" on Vercel/InfinityFree, "/rafi-portfolio/" on GitHub Pages.
  var path = window.location.pathname.replace(/\/+$/, "");
  if (path !== "" && path !== "/rafi-portfolio") return;

  // Base-path-safe image URL, derived from this script's own URL.
  var scriptSrc = (document.currentScript && document.currentScript.src) || "";
  var imgSrc = scriptSrc
    ? scriptSrc.replace(/new-year-popup\.js.*$/, "new-year-2027.svg")
    : "new-year-2027.svg";

  function show() {

    var backdrop = document.createElement("div");
    backdrop.className = "ny-popup-backdrop";
    backdrop.setAttribute("style", "position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:12px;background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;border:none;box-shadow:none;opacity:1;transition:none");
    backdrop.innerHTML =
      '<div class="ny-popup" role="dialog" aria-modal="true" aria-label="Happy New Year 2027 — best wishes from Rafi" style="position:relative;width:min(520px,100%);max-height:calc(100dvh - 24px);margin:auto;padding:0;background:transparent;border:none;outline:none;border-radius:0;box-shadow:none;transform:none">' +
        '<button type="button" class="ny-popup-close" aria-label="Close" style="position:absolute;top:8px;right:8px;z-index:2;width:36px;height:36px;padding:0;border:none;outline:none;border-radius:0;background:transparent;box-shadow:none;color:#fff;font-size:32px;line-height:1;cursor:pointer;text-shadow:0 1px 6px rgba(0,0,0,.8)">&times;</button>' +
        '<img class="ny-popup-img" src="' + imgSrc + '" alt="Happy New Year 2027 — Sending you my best wishes for an amazing year. From Rafi" style="display:block;width:100%;height:auto;max-height:calc(100dvh - 24px);margin:0 auto;object-fit:contain;object-position:center;border:none;outline:none;border-radius:0;box-shadow:none;background:transparent;transform:none" />' +
      "</div>";

    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.appendChild(backdrop);
    // Next frame so the fade/zoom transition runs.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { backdrop.classList.add("ny-popup-open"); });
    });

    var closeBtn = backdrop.querySelector(".ny-popup-close");

    var closed = false;
    function close() {
      if (closed) return;
      closed = true;
      backdrop.classList.remove("ny-popup-open");
      backdrop.style.pointerEvents = "none";
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      // Tell the notice marquee (and anything else) to resume sliding.
      try { window.dispatchEvent(new Event("ny-popup-closed")); } catch (e) {}
      setTimeout(function () {
        if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
        try { window.dispatchEvent(new Event("ny-popup-closed")); } catch (e) {}
      }, 320);
    }
    function onKey(ev) {
      if (ev.key === "Escape") close();
    }
    closeBtn.addEventListener("click", close);
    // Mouse wheel / touch scroll dismisses the popup so scrolling never feels trapped.
    backdrop.addEventListener("wheel", close, { passive: true });
    backdrop.addEventListener("touchmove", close, { passive: true });
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) close();
    });
    document.addEventListener("keydown", onKey);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(show, 450); });
  } else {
    setTimeout(show, 450);
  }
})();
