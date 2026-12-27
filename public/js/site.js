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
      doc.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".nav a").forEach(function (a) {
    a.addEventListener("click", function () { body.classList.remove("menu-open"); doc.classList.remove("menu-open"); if (toggle) toggle.setAttribute("aria-expanded", "false"); });
  });
  window.addEventListener("pageshow", function () { body.classList.remove("menu-open"); doc.classList.remove("menu-open"); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1020 && body.classList.contains("menu-open")) { body.classList.remove("menu-open"); doc.classList.remove("menu-open"); } });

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
    if (body.classList.contains("menu-open") && toggle) { body.classList.remove("menu-open"); doc.classList.remove("menu-open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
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

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Services explorer: hover, focus or tap-preview swaps the panel; click opens the service page
  document.querySelectorAll(".explorer").forEach(function (ex) {
    var items = ex.querySelectorAll(".ex-item");
    var panels = ex.querySelectorAll(".ex-panel");
    var show = function (i) {
      items.forEach(function (el) { el.classList.toggle("is-on", el.getAttribute("data-i") === i); });
      panels.forEach(function (el) { el.classList.toggle("is-on", el.getAttribute("data-i") === i); });
    };
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    items.forEach(function (el) {
      var i = el.getAttribute("data-i");
      el.addEventListener("mouseenter", function () { show(i); });
      el.addEventListener("focus", function () { show(i); });
    });
  });

  // Rotating role in the hero headline
  var rot = document.querySelector(".rotator");
  if (rot && !reduce) {
    var words = rot.querySelectorAll(".rot-item"), idx = 0, paused = false;
    rot.closest("h1").addEventListener("mouseenter", function () { paused = true; });
    rot.closest("h1").addEventListener("mouseleave", function () { paused = false; });
    setInterval(function () {
      if (paused || document.hidden) return;
      var cur = words[idx]; idx = (idx + 1) % words.length; var next = words[idx];
      cur.classList.remove("is-on"); cur.classList.add("is-out");
      next.classList.remove("is-out"); next.classList.add("is-on");
      setTimeout(function () { cur.classList.remove("is-out"); }, 500);
    }, 2400);
  }

  // Scroll reveal with GSAP when available and motion is allowed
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
  var heroImg = document.querySelector(".hero-media img:not(.hero-mark)");
  if (heroImg) gsap.from(heroImg, { opacity: 0, scale: 1.03, duration: 1, ease: "power2.out" });
  var note = document.querySelector(".hero-note");
  if (note) gsap.from(note, { opacity: 0, y: 20, duration: 0.7, delay: 0.45, ease: "power2.out" });

  // Brand mark: slow spin plus scroll parallax
  var mark = document.querySelector(".hero-mark");
  if (mark) {
    gsap.from(mark, { opacity: 0, scale: 0.7, rotation: -40, duration: 1.2, ease: "power3.out", delay: 0.2 });
    gsap.to(mark, { rotation: "+=360", duration: 80, ease: "none", repeat: -1 });
    gsap.to(mark, { yPercent: 35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  // Count-up numbers
  document.querySelectorAll(".count").forEach(function (el) {
    var to = +el.getAttribute("data-to"), o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", delay: 0.3, onUpdate: function () { el.textContent = Math.round(o.v); } });
  });

  // Process line fills as you scroll and lights up each step
  document.querySelectorAll(".steps-progress").forEach(function (wrap) {
    var line = wrap.querySelector(".steps-line span");
    var steps = wrap.querySelectorAll(".step");
    if (!line) return;
    gsap.to(line, {
      scaleX: 1, ease: "none",
      scrollTrigger: {
        trigger: wrap, start: "top 75%", end: "bottom 55%", scrub: 0.6,
        onUpdate: function (st) { steps.forEach(function (s, i) { s.classList.toggle("is-lit", st.progress >= i / steps.length + 0.02 || st.progress > 0.98); }); }
      }
    });
  });

  // Gentle parallax on feature photos
  document.querySelectorAll(".split-media img").forEach(function (im) {
    gsap.fromTo(im, { yPercent: -5, scale: 1.1 }, { yPercent: 5, scale: 1.1, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Industry and tile images: subtle lift as they enter
  document.querySelectorAll(".industry img").forEach(function (im) {
    gsap.fromTo(im, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "center center", scrub: true } });
  });
})();
