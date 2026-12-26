(function () {
  var doc = document.documentElement;
  var body = document.body;

  // Header border on scroll
  var header = document.querySelector(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Submenus: click to open on touch / small screens, Escape to close
  document.querySelectorAll(".has-menu > .nav-link").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var li = btn.parentElement;
      var open = !li.classList.contains("open");
      document.querySelectorAll(".has-menu.open").forEach(function (o) { if (o !== li) { o.classList.remove("open"); o.firstElementChild.setAttribute("aria-expanded", "false"); } });
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      e.preventDefault();
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-menu.open").forEach(function (o) { o.classList.remove("open"); o.firstElementChild.setAttribute("aria-expanded", "false"); o.firstElementChild.focus(); });
    if (body.classList.contains("menu-open") && toggle) { body.classList.remove("menu-open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-menu")) document.querySelectorAll(".has-menu.open").forEach(function (o) { o.classList.remove("open"); o.firstElementChild.setAttribute("aria-expanded", "false"); });
  });

  // Contact form: compose an email to the right inbox (static site, no server)
  document.querySelectorAll("form[data-mailto]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var topic = data.get("topic") || "General enquiry";
      var to = topic === "Careers" ? "hr@techdestin.com" : form.getAttribute("data-mailto");
      var lines = [];
      data.forEach(function (v, k) { if (k !== "topic" && v) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + ": " + v); });
      var subject = "Website enquiry: " + topic + (data.get("company") ? " (" + data.get("company") + ")" : "");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      var note = form.querySelector(".form-status");
      if (note) note.textContent = "Your email app should now open with your message ready to send to " + to + ".";
    });
  });

  // Scroll reveal with GSAP when available and motion is allowed
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) { doc.classList.remove("js"); return; }
  window.__tdReady = true;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.batch(".reveal", {
    start: "top 88%",
    once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.08, overwrite: true }); }
  });
  var heroText = document.querySelectorAll(".hero-copy > *");
  if (heroText.length) gsap.from(heroText, { opacity: 0, y: 18, duration: 0.7, ease: "power2.out", stagger: 0.07 });
  var heroImg = document.querySelector(".hero-media img");
  if (heroImg) gsap.from(heroImg, { opacity: 0, scale: 1.03, duration: 1, ease: "power2.out" });
  var note = document.querySelector(".hero-note");
  if (note) gsap.from(note, { opacity: 0, y: 20, duration: 0.7, delay: 0.45, ease: "power2.out" });
})();
