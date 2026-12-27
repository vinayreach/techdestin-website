// Static site generator for techdestin.com. Run: node tools/build.mjs
import fs from "node:fs";
import path from "node:path";
import { company, services, staffing, recruitProcess, roles, industries, jobs, articles, values, homeFaqs } from "./content.mjs";

const OUT = path.resolve("public");
const SITE = "https://www.techdestin.com";
const YEAR = 2026;
const pages = [];
import crypto from "node:crypto";
const ver = (f) => crypto.createHash("md5").update(fs.readFileSync(path.join("public", f))).digest("hex").slice(0, 8);
const V = { css: ver("css/site.css"), js: ver("js/site.js") };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const icon = (d) => `<span class="tile-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg></span>`;
const ICONS = {
  people: '<path d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19"/><circle cx="10" cy="7.5" r="3.5"/><path d="M20 19v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 4.2a3.5 3.5 0 0 1 0 6.6"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  team: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 10"/>',
};
const img = (name, alt, { sizes = "(max-width: 900px) 100vw, 50vw", eager = false, cls = "" } = {}) =>
  `<img src="/images/${name}.webp" srcset="/images/${name}-sm.webp 800w, /images/${name}.webp 1600w" sizes="${sizes}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${cls ? ` class="${cls}"` : ""}>`;
const fmtDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// ---------- Navigation ----------
const nav = [
  { label: "Services", href: "/services/", items: services.slice(0, 8).map((s) => [s.title, `/services/${s.slug}/`, s.short]), all: ["All services", "/services/"] },
  { label: "Staffing", href: "/staffing/", items: [...staffing.map((s) => [s.title, `/staffing/${s.slug}/`, s.short]), ["How we recruit", "/staffing/how-we-recruit/", "Our screening and placement process."], ["Roles we place", "/roles/", "The IT roles we recruit for most often."]], all: ["Staffing overview", "/staffing/"] },
  { label: "Industries", href: "/industries/", items: industries.slice(0, 8).map((s) => [s.title, `/industries/${s.slug}/`, s.short]), all: ["All industries", "/industries/"] },
  { label: "Careers", href: "/careers/" },
  { label: "Company", href: "/about/", items: [["About TechDestin", "/about/", "Who we are and what we value."], ["Our approach", "/about/approach/", "How we work with clients and consultants."], ["Why TechDestin", "/why-techdestin/", "What you can expect from us."], ["Insights", "/insights/", "Articles on staffing, cloud and delivery."], ["FAQ", "/faq/", "Answers to common questions."], ["Contact", "/contact/", "Get in touch with our team."]] },
];

function header(current) {
  const li = nav.map((n, i) => {
    const active = current.startsWith(n.href) ? ' aria-current="page"' : "";
    if (!n.items) return `<li><a class="nav-link" href="${n.href}"${active}>${n.label}</a></li>`;
    const items = n.items.map(([t, h, d]) => `<a href="${h}"><strong>${esc(t)}</strong><span>${esc(d)}</span></a>`).join("");
    const all = n.all ? `<a class="menu-all" href="${n.all[1]}">${n.all[0]} →</a>` : "";
    return `<li class="has-menu"><button class="nav-link" type="button" aria-expanded="false" aria-controls="m${i}"${active}>${n.label}${chev}</button><div class="menu-panel" id="m${i}">${items}${all}</div></li>`;
  }).join("");
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="container header-inner">
<a class="brand" href="/" aria-label="TechDestin home"><img src="/brand/techdestin-logo-dark.png" alt="TechDestin" width="2059" height="727"></a>
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span class="sr-only">Menu</span></button>
<nav class="nav" id="site-nav" aria-label="Main"><ul>${li}</ul><a class="btn btn-primary header-cta" href="/contact/">Talk to us</a></nav>
</div></header>`;
}

function footer() {
  const col = (title, links) => `<div class="footer-col"><h3>${title}</h3><ul>${links.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join("")}</ul></div>`;
  return `<footer class="site-footer pattern"><div class="container">
<div class="footer-top">
<div class="footer-brand"><img src="/brand/techdestin-logo-white.png" alt="TechDestin" width="2059" height="727" loading="lazy"><p>IT staffing and technology services from Cedar Park, Texas. ${esc(company.tagline)}.</p>
<p class="footer-contact">${esc(company.street)}<br>${esc(company.city)}<br><a href="mailto:${company.email}">${company.email}</a><br><a href="mailto:${company.hrEmail}">${company.hrEmail}</a></p></div>
${col("Services", services.slice(0, 7).map((s) => [s.title, `/services/${s.slug}/`]))}
${col("Staffing", [...staffing.map((s) => [s.title, `/staffing/${s.slug}/`]), ["How we recruit", "/staffing/how-we-recruit/"], ["Roles we place", "/roles/"]])}
${col("Industries", industries.slice(0, 7).map((s) => [s.title, `/industries/${s.slug}/`]))}
${col("Company", [["About", "/about/"], ["Our approach", "/about/approach/"], ["Why TechDestin", "/why-techdestin/"], ["Careers", "/careers/"], ["Open roles", "/careers/open-roles/"], ["Insights", "/insights/"], ["FAQ", "/faq/"], ["Contact", "/contact/"]])}
</div>
<div class="footer-bottom"><p>© ${YEAR} ${company.legal} All rights reserved.</p><ul><li><a href="/privacy-policy/">Privacy</a></li><li><a href="/terms/">Terms</a></li><li><a href="/accessibility/">Accessibility</a></li><li><a href="/equal-opportunity/">Equal opportunity</a></li><li><a href="/sitemap/">Sitemap</a></li></ul></div>
</div></footer>`;
}

function layout({ url, title, description, body, image = "exec-team", schema = [] }) {
  const full = url === "/" ? `${company.name} | IT Staffing & Technology Consulting in Texas` : `${title} | ${company.name}`;
  const org = { "@context": "https://schema.org", "@type": "Organization", name: company.legal, url: SITE, logo: `${SITE}/brand/techdestin-logo-dark.png`, email: company.email, address: { "@type": "PostalAddress", streetAddress: company.street, addressLocality: "Cedar Park", addressRegion: "TX", postalCode: "78641", addressCountry: "US" } };
  const ld = [org, ...schema].map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="TechDestin"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${SITE}/images/${image}.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f2a1f">
<link rel="icon" href="/brand/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
<link rel="preload" href="/fonts/poppins-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/poppins-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${V.css}">
<script>document.documentElement.classList.add("js");setTimeout(function(){if(!window.__tdReady)document.documentElement.classList.remove("js")},2500);</script>
${ld}
</head>
<body>
${header(url)}
<main id="main">
${body}
</main>
${footer()}
<script src="/js/gsap.min.js" defer></script>
<script src="/js/ScrollTrigger.min.js" defer></script>
<script src="/js/site.js?v=${V.js}" defer></script>
</body>
</html>`;
}

function page(url, opts) { pages.push({ url, ...opts }); }

// ---------- Shared blocks ----------
const crumbs = (trail) => `<ol class="crumbs" aria-label="Breadcrumb"><li><a href="/">Home</a></li>${trail.map(([t, h]) => (h ? `<li><a href="${h}">${esc(t)}</a></li>` : `<li aria-current="page">${esc(t)}</li>`)).join("")}</ol>`;
const crumbSchema = (trail, url) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ...trail].map(([t, h], i) => ({ "@type": "ListItem", position: i + 1, name: t, item: `${SITE}${h || url}` })) });

function pageHero({ trail, kicker, title, lead, image, alt, actions = "" }) {
  return `<section class="page-hero"><div class="container">${crumbs(trail)}
<div class="page-hero-grid${image ? "" : " no-media"}"><div>${kicker ? `<span class="kicker">${esc(kicker)}</span>` : ""}<h1>${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ""}${actions}</div>
${image ? `<div class="page-hero-media">${img(image, alt, { eager: true, sizes: "(max-width: 900px) 100vw, 45vw" })}</div>` : ""}</div></div></section>`;
}

const ctaBand = (title = "Let's talk about your next hire or project", text = "Tell us what you need and we will arrange a short call to discuss roles, timelines and next steps.") => `<section class="section-tight"><div class="container"><div class="cta-band pattern reveal"><div><h2>${esc(title)}</h2><p>${esc(text)}</p></div><div class="btn-row"><a class="btn btn-primary" href="/contact/">Contact us ${arrow}</a><a class="btn btn-light" href="/careers/">Find a job</a></div></div></div></section>`;

const tile = (href, image, title, text, more = "Learn more") => `<a class="tile reveal" href="${href}"><div class="tile-img">${img(image, "", { sizes: "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" })}</div><div class="tile-body"><h3>${esc(title)}</h3><p>${esc(text)}</p><span class="more">${more} ${arrow}</span></div></a>`;

const faqBlock = (faqs, title = "Frequently asked questions") => `<section class="section"><div class="container"><div class="section-head center reveal"><h2>${esc(title)}</h2></div><div class="faq">${faqs.map(([q, a]) => `<details class="reveal"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div></section>`;
const faqSchema = (faqs) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

const industryCard = (i) => `<a class="industry reveal" href="/industries/${i.slug}/">${img(i.image, "", { sizes: "(max-width: 640px) 100vw, 25vw" })}<span>${esc(i.title)}<small>${esc(i.short)}</small></span></a>`;

const asideCard = (title, text, links, label) => `<aside class="aside-card"><h3>${esc(title)}</h3><p>${esc(text)}</p><a class="btn btn-primary" href="/contact/">Contact us ${arrow}</a>
${links.length ? `<ul class="aside-list"><li class="aside-label">${esc(label)}</li>${links.map(([t, h]) => `<li><a href="${h}">${esc(t)} <span aria-hidden="true">→</span></a></li>`).join("")}</ul>` : ""}</aside>`;

// ---------- Home ----------
page("/", {
  title: "Home", description: "TechDestin is an IT staffing and technology consulting company in Cedar Park, Texas. We place skilled IT professionals and deliver application, cloud, DevOps and data projects.",
  schema: [faqSchema(homeFaqs)],
  body: `
<section class="hero"><div class="container hero-grid">
<div class="hero-copy">
<h1><span class="sr-only">The right IT talent. Delivered with care.</span><span aria-hidden="true">The right<br><span class="rotator"><span class="rot-item is-on">IT talent.</span><span class="rot-item">developers.</span><span class="rot-item">DevOps engineers.</span><span class="rot-item">cloud architects.</span><span class="rot-item">data engineers.</span><span class="rot-item">Oracle DBAs.</span></span><br><mark>Delivered</mark> with care.</span></h1>
<p class="hero-lead">TechDestin matches skilled IT professionals with great companies, and delivers the software, cloud and DevOps projects that move your business forward.</p>
<div class="btn-row"><a class="btn btn-primary" href="/contact/">Hire IT talent ${arrow}</a><a class="btn btn-outline" href="/careers/">Explore careers</a></div>
<div class="hero-meta"><div><strong><span class="count" data-to="15">15</span>+ years</strong><span>combined management experience in consulting, staffing and delivery</span></div><div><strong>Cedar Park, TX</strong><span>supporting clients and consultants across the United States</span></div></div>
</div>
<div class="hero-media"><img class="hero-mark" src="/brand/techdestin-mark-lime.png" alt="" width="704" height="727" aria-hidden="true">${img("exec-team", "A team of professionals meeting around a table with laptops", { eager: true, sizes: "(max-width: 900px) 100vw, 48vw" })}
<div class="hero-note"><p>We are with you every step of the way</p><ul><li>Placement</li><li>Mentoring</li><li>Advanced-level programming</li></ul></div></div>
</div></section>
<section class="marquee" aria-label="Technologies our consultants work with"><p class="marquee-label">Technologies our consultants work with</p><div class="marquee-track"><ul><li>Java</li><li>.NET</li><li>Python</li><li>React</li><li>Node.js</li><li>AWS</li><li>Microsoft Azure</li><li>Google Cloud</li><li>Kubernetes</li><li>Docker</li><li>Terraform</li><li>Jenkins</li><li>Ansible</li><li>Oracle</li><li>SQL Server</li><li>Snowflake</li><li>Databricks</li><li>Power BI</li><li>Salesforce</li><li>ServiceNow</li><li>Selenium</li><li>Playwright</li></ul><ul aria-hidden="true"><li>Java</li><li>.NET</li><li>Python</li><li>React</li><li>Node.js</li><li>AWS</li><li>Microsoft Azure</li><li>Google Cloud</li><li>Kubernetes</li><li>Docker</li><li>Terraform</li><li>Jenkins</li><li>Ansible</li><li>Oracle</li><li>SQL Server</li><li>Snowflake</li><li>Databricks</li><li>Power BI</li><li>Salesforce</li><li>ServiceNow</li><li>Selenium</li><li>Playwright</li></ul></div></section>

<section class="section section-soft"><div class="container">
<div class="section-head reveal"><h2>Two ways we help</h2><p>Whether you are building a team or building your career, you work with people who understand technology and take the time to understand you.</p></div>
<div class="paths">
<a class="path reveal" href="/staffing/">${img("consult-discuss", "Two colleagues discussing a project at a desk", { sizes: "(max-width: 900px) 100vw, 50vw" })}<div class="path-body"><h3>For employers</h3><p>Skilled IT professionals and delivery teams, screened and ready to contribute.</p><ul><li>Contract, contract-to-hire and direct hire</li><li>Project teams for application, cloud and DevOps work</li><li>One point of contact from brief to start date</li></ul><span class="text-link">Hire with TechDestin ${arrow}</span></div></a>
<a class="path reveal" href="/careers/">${img("engineer-laptop", "A software engineer working on a laptop", { sizes: "(max-width: 900px) 100vw, 50vw" })}<div class="path-body"><h3>For IT professionals</h3><p>Challenging projects with companies across the US, and support that continues after you start.</p><ul><li>Roles in development, DevOps, cloud, data and more</li><li>Mentoring and advanced-level programming guidance</li><li>Competitive pay and comprehensive benefits</li></ul><span class="text-link">See open roles ${arrow}</span></div></a>
</div></div></section>

<section class="section"><div class="container">
<div class="section-head reveal"><h2>Services built around your goals</h2><p>From a single specialist to a full delivery team, we provide the skills and structure to get technology work done well.</p></div>
${explorer(services.slice(0, 7))}
<p style="margin-top:36px" class="reveal"><a class="text-link" href="/services/">View all ${services.length} services ${arrow}</a></p>
</div></section>

<section class="section section-dark pattern"><div class="container">
<div class="section-head reveal"><h2>How we work with you</h2><p>A simple, transparent process, whether you need one engineer or a project team.</p></div>
<div class="steps steps-progress"><div class="steps-line" aria-hidden="true"><span></span></div>${[["Listen", "We learn your goals, team, timeline and the skills that really matter."], ["Match", "We search, screen and present people or a team that fits the work."], ["Deliver", "Consultants start with clear expectations and a smooth onboarding."], ["Support", "We stay in touch with you and the consultant throughout the engagement."]].map(([t, d]) => `<div class="step reveal"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
</div></section>

<section class="section"><div class="container split">
<div class="split-media reveal">${img("mentor", "A team lead helping a colleague at his computer")}</div>
<div class="split-body reveal"><h2>Talent matched to the work, not just the job title</h2><p>We take pride in matching the right talent with great companies and career opportunities in the IT industry. Our recruiters work with technical reviewers so every candidate you meet has been checked against the real requirements of the role.</p>
<ul class="checks"><li><strong>Technical screening</strong> against your stack and seniority level</li><li><strong>Verified eligibility</strong>, with background and work authorization checks</li><li><strong>Flexible models</strong> that match your budget and plans</li></ul>
<a class="btn btn-dark" href="/staffing/how-we-recruit/">How we recruit ${arrow}</a></div>
</div></section>

<section class="section section-lime"><div class="container">
<div class="section-head reveal"><h2>Engagement models</h2><p>Choose the arrangement that fits the work. You can change models as your needs change.</p></div>
<div class="models reveal">${staffing.map((s) => `<a class="model" href="/staffing/${s.slug}/"><h3>${esc(s.title)}</h3><p>${esc(s.short)}</p><span class="more">Details ${arrow}</span></a>`).join("")}</div>
</div></section>

<section class="section"><div class="container">
<div class="section-head reveal"><h2>Industries we support</h2><p>Our consultants bring experience from organizations with very different needs, from regulated industries to fast-moving retail.</p></div>
<div class="industry-grid">${industries.slice(0, 8).map(industryCard).join("")}</div>
</div></section>

<section class="section section-dark"><div class="container split reverse">
<div class="split-media reveal">${img("young-team", "Three young professionals standing together in a studio")}</div>
<div class="split-body reveal"><h2>Build your IT career with TechDestin</h2><p>We are looking for talented people ready to take on challenging projects across the US. We are an equal opportunity employer offering competitive salaries and comprehensive benefits.</p>
<ul class="checks">${jobs.map((j) => `<li><strong>${esc(j.title)}</strong>: ${esc(j.summary)}</li>`).join("")}</ul>
<div class="btn-row"><a class="btn btn-primary" href="/careers/open-roles/">View open roles ${arrow}</a><a class="btn btn-light" href="mailto:${company.hrEmail}">Email your resume</a></div></div>
</div></section>

<section class="section"><div class="container">
<div class="section-head reveal"><h2>What we stand for</h2><p>Our core values guide how we treat clients, consultants and each other.</p></div>
<div class="values">${values.map(([t, d], i) => `<div class="value reveal">${icon(ICONS[["heart", "shield", "team", "eye"][i]])}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
</div></section>

<section class="section section-soft"><div class="container">
<div class="section-head reveal"><h2>Insights</h2><p>Practical articles on hiring, delivery and technology.</p></div>
<div class="posts">${articles.slice(0, 3).map(postCard).join("")}</div>
</div></section>

${faqBlock(homeFaqs)}
${ctaBand()}`,
});

function explorer(list) {
  const items = list.map((s, i) => `<li><a class="ex-item${i === 0 ? " is-on" : ""}" href="/services/${s.slug}/" data-i="${i}"><span class="ex-title">${esc(s.title)}</span><span class="ex-short">${esc(s.short)}</span>${arrow}</a></li>`).join("");
  const panels = list.map((s, i) => `<div class="ex-panel${i === 0 ? " is-on" : ""}" data-i="${i}">${img(s.image, "", { sizes: "(max-width: 900px) 100vw, 55vw" })}<div class="ex-caption"><h3>${esc(s.title)}</h3><p>${esc(s.hero)}</p><ul class="pills">${s.offers.slice(0, 3).map(([t]) => `<li>${esc(t)}</li>`).join("")}</ul></div></div>`).join("");
  return `<div class="explorer reveal"><ul class="ex-list">${items}</ul><div class="ex-panels" aria-hidden="true">${panels}</div></div>`;
}

function postCard(a) {
  return `<a class="post reveal" href="/insights/${a.slug}/">${img(a.image, "", { sizes: "(max-width: 640px) 100vw, 33vw" })}<div class="post-body"><p class="post-meta">${fmtDate(a.date)}</p><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p></div></a>`;
}

// ---------- Services ----------
page("/services/", {
  title: "IT Services", description: "IT staffing, application development, consulting, cloud, DevOps, data, security, QA and AI services from TechDestin.",
  schema: [crumbSchema([["Services"]], "/services/")],
  body: `${pageHero({ trail: [["Services"]], kicker: "Services", title: "Technology services that deliver results", lead: "Skilled people and proven delivery practices for every stage of your technology work, from planning to support.", image: "collab-laptop", alt: "Two colleagues collaborating on a laptop", actions: `<div class="btn-row"><a class="btn btn-primary" href="/contact/">Discuss your project ${arrow}</a></div>` })}
<section class="section"><div class="container"><div class="tiles">${services.map((s) => tile(`/services/${s.slug}/`, s.image, s.title, s.short)).join("")}</div></div></section>
${ctaBand("Not sure which service you need?", "Describe the problem you are trying to solve and we will suggest the right mix of people and services.")}`,
});

for (const s of services) {
  const others = services.filter((o) => o !== s).slice(0, 6);
  page(`/services/${s.slug}/`, {
    title: s.title, description: `${s.short} ${s.hero}`.slice(0, 158), image: s.image,
    schema: [crumbSchema([["Services", "/services/"], [s.title]], `/services/${s.slug}/`), { "@context": "https://schema.org", "@type": "Service", name: s.title, provider: { "@type": "Organization", name: company.legal }, areaServed: "United States", description: s.short }, ...(s.faqs ? [faqSchema(s.faqs)] : [])],
    body: `${pageHero({ trail: [["Services", "/services/"], [s.title]], kicker: "Services", title: s.title, lead: s.hero, image: s.image, alt: `${s.title} at TechDestin`, actions: `<div class="btn-row"><a class="btn btn-primary" href="/contact/">Talk to an expert ${arrow}</a><a class="btn btn-outline" href="/staffing/">Hire talent</a></div>` })}
<section class="section"><div class="container detail-grid">
<div class="prose">
<h2>Overview</h2><p>${esc(s.intro)}</p>
<h2>What we offer</h2><div class="offer-grid">${s.offers.map(([t, d]) => `<div class="offer reveal"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
<h2>What you can expect</h2><ul class="checks">${s.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
<h2>Technologies</h2><ul class="pills">${s.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</div>
${asideCard(`Get started with ${s.title}`, "Tell us about your goals and timeline. We will reply with next steps and suggested options.", others.map((o) => [o.title, `/services/${o.slug}/`]), "Related services")}
</div></section>
<section class="section section-dark"><div class="container"><div class="section-head reveal"><h2>How engagements work</h2><p>Every engagement follows a clear path, with regular check-ins and no surprises.</p></div>
<div class="steps">${[["Discovery", "We discuss goals, constraints and success measures."], ["Proposal", "You receive a clear scope, team and timeline."], ["Delivery", "Work proceeds in short cycles with regular demos and reports."], ["Support", "We stay available after launch for fixes and improvements."]].map(([t, d]) => `<div class="step reveal"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></div></section>
${s.faqs ? faqBlock(s.faqs) : ""}
${ctaBand()}`,
  });
}

// ---------- Staffing ----------
page("/staffing/", {
  title: "IT Staffing", description: "Contract, contract-to-hire, direct hire and staff augmentation for IT roles across the United States.",
  schema: [crumbSchema([["Staffing"]], "/staffing/")],
  body: `${pageHero({ trail: [["Staffing"]], kicker: "Staffing", title: "IT staffing that fits the way you hire", lead: "Our premium staffing service helps your business grow by matching the right talent to your needs. We recruit, manage and retain professionals and place them where they can succeed.", image: "senior-consultant", alt: "An experienced consultant working on a laptop", actions: `<div class="btn-row"><a class="btn btn-primary" href="/contact/">Request candidates ${arrow}</a><a class="btn btn-outline" href="/roles/">Roles we place</a></div>` })}
<section class="section"><div class="container"><div class="section-head reveal"><h2>Choose your engagement model</h2><p>Each model suits a different situation. We will help you choose, and you can switch as your needs change.</p></div>
<div class="tiles">${staffing.map((s) => tile(`/staffing/${s.slug}/`, s.image, s.title, s.short)).join("")}${tile("/staffing/how-we-recruit/", "interview", "How we recruit", "Our step-by-step process for finding, screening and supporting professionals.", "See the process")}${tile("/roles/", "dev-pair", "Roles we place", "Software, DevOps, cloud, data, database, QA, project and analyst roles.", "Browse roles")}</div></div></section>
<section class="section section-soft"><div class="container split">
<div class="split-media reveal">${img("woman-phone", "A recruiter speaking on the phone at her desk")}</div>
<div class="split-body reveal"><h2>Why companies staff with TechDestin</h2><ul class="checks"><li><strong>Technical depth.</strong> Our management team brings more than 15 years of combined experience in consulting, software development, DevOps, cloud computing, outsourcing and staffing.</li><li><strong>Careful screening.</strong> Candidates are checked against the real requirements of the role before you meet them.</li><li><strong>Compliance handled.</strong> Background checks, employment eligibility and onboarding paperwork are managed for you.</li><li><strong>Ongoing care.</strong> We stay in touch after the start date to keep placements on track.</li></ul><a class="btn btn-dark" href="/contact/">Talk to our team ${arrow}</a></div>
</div></section>
${ctaBand()}`,
});

for (const s of staffing) {
  page(`/staffing/${s.slug}/`, {
    title: s.title, description: `${s.title} from TechDestin: ${s.short}`, image: s.image,
    schema: [crumbSchema([["Staffing", "/staffing/"], [s.title]], `/staffing/${s.slug}/`)],
    body: `${pageHero({ trail: [["Staffing", "/staffing/"], [s.title]], kicker: "Staffing", title: s.title, lead: s.short, image: s.image, alt: `${s.title} with TechDestin`, actions: `<div class="btn-row"><a class="btn btn-primary" href="/contact/">Request candidates ${arrow}</a></div>` })}
<section class="section"><div class="container detail-grid"><div class="prose">
<h2>Overview</h2><p>${esc(s.intro)}</p>
<h2>When to use it</h2><ul class="checks">${s.when.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
<h2>How it works</h2><div class="steps" style="grid-template-columns:1fr">${s.how.map((h) => `<div class="step reveal"><p>${esc(h)}</p></div>`).join("")}</div>
<h2>Roles we commonly fill</h2><ul class="pills">${roles.map((r) => `<li><a href="/roles/${r.slug}/">${esc(r.title)}</a></li>`).join("")}</ul>
</div>${asideCard("Need someone soon?", "Share the role and timeline. We will confirm the right model and start the search.", staffing.filter((o) => o !== s).map((o) => [o.title, `/staffing/${o.slug}/`]).concat([["How we recruit", "/staffing/how-we-recruit/"]]), "Other models")}</div></section>
${ctaBand()}`,
  });
}

page("/staffing/how-we-recruit/", {
  title: "How We Recruit", description: "TechDestin's recruiting process: understanding the role, searching, screening, verifying and supporting every placement.",
  schema: [crumbSchema([["Staffing", "/staffing/"], ["How we recruit"]], "/staffing/how-we-recruit/")],
  body: `${pageHero({ trail: [["Staffing", "/staffing/"], ["How we recruit"]], kicker: "Staffing", title: "How we recruit", lead: "A careful, consistent process so you meet fewer candidates, and better ones.", image: "interview", alt: "A recruiter interviewing a candidate" })}
<section class="section"><div class="container"><div class="steps" style="grid-template-columns:repeat(3,1fr)">${recruitProcess.map(([t, d]) => `<div class="step reveal"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></div></section>
<section class="section section-soft"><div class="container split"><div class="split-media reveal">${img("businessmen-notes", "Colleagues reviewing notes together in a meeting")}</div><div class="split-body reveal"><h2>Screening that respects your time</h2><p>Before a profile reaches you, we confirm technical skills, communication, availability and work authorization. You get short, clear notes on each candidate so interviews focus on the final decision.</p><ul class="checks"><li>Skills checked against your stack and seniority</li><li>References and employment history reviewed</li><li>Background and drug screening where required</li><li>Rates, start dates and expectations agreed up front</li></ul></div></div></section>
${ctaBand()}`,
});

// ---------- Roles ----------
page("/roles/", {
  title: "Roles We Place", description: "IT roles TechDestin recruits for: software, DevOps, cloud, data, database, QA, project management and business analysis.",
  schema: [crumbSchema([["Roles we place"]], "/roles/")],
  body: `${pageHero({ trail: [["Roles we place"]], kicker: "Staffing", title: "IT roles we place", lead: "Specialists across development, infrastructure, data and delivery, on contract, contract-to-hire or permanent terms.", image: "dev-pair", alt: "Two developers working together at a computer" })}
<section class="section"><div class="container"><div class="tiles">${roles.map((r) => tile(`/roles/${r.slug}/`, r.image, r.title, r.short, "View role")).join("")}</div></div></section>
${ctaBand("Looking for a role that is not listed?", "We recruit across many IT specialties. Tell us what you need and we will tell you how we can help.")}`,
});

for (const r of roles) {
  page(`/roles/${r.slug}/`, {
    title: `Hire ${r.title}`, description: `Hire ${r.title} through TechDestin. ${r.short}`, image: r.image,
    schema: [crumbSchema([["Roles we place", "/roles/"], [r.title]], `/roles/${r.slug}/`)],
    body: `${pageHero({ trail: [["Roles we place", "/roles/"], [r.title]], kicker: "Roles we place", title: `Hire ${r.title}`, lead: `${r.short} Available on contract, contract-to-hire and direct-hire terms.`, image: r.image, alt: r.title, actions: `<div class="btn-row"><a class="btn btn-primary" href="/contact/">Request candidates ${arrow}</a><a class="btn btn-outline" href="/careers/">I am looking for a role</a></div>` })}
<section class="section"><div class="container detail-grid"><div class="prose">
<h2>Common job titles</h2><ul class="pills">${r.titles.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
<h2>Skills we screen for</h2><ul class="pills">${r.skills.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
<h2>How we find the right fit</h2><p>We start by understanding the work: the systems involved, the team and what success looks like. Recruiters and technical reviewers then screen candidates against those needs, so the people you meet have already shown the skills the role requires.</p>
<ul class="checks"><li>Technical screening against your requirements</li><li>Work authorization and background checks completed</li><li>Clear notes on each shortlisted candidate</li><li>Support after the start date</li></ul>
</div>${asideCard(`Hiring ${r.title}?`, "Send us the job description and we will be in touch with next steps.", roles.filter((o) => o !== r).map((o) => [o.title, `/roles/${o.slug}/`]), "Other roles")}</div></section>
${ctaBand()}`,
  });
}

// ---------- Industries ----------
page("/industries/", {
  title: "Industries", description: "TechDestin supports healthcare, financial services, insurance, retail, manufacturing, telecom, logistics, public sector and energy organizations.",
  schema: [crumbSchema([["Industries"]], "/industries/")],
  body: `${pageHero({ trail: [["Industries"]], kicker: "Industries", title: "Experience across industries", lead: "Every industry has its own systems, rules and pressures. We bring people who understand them.", image: "open-office", alt: "An open-plan office with people working at desks" })}
<section class="section"><div class="container"><div class="industry-grid" style="grid-template-columns:repeat(3,1fr)">${industries.map(industryCard).join("")}</div></div></section>
${ctaBand()}`,
});

for (const i of industries) {
  page(`/industries/${i.slug}/`, {
    title: i.title, description: `IT staffing and technology services for ${i.title}. ${i.short}`, image: i.image,
    schema: [crumbSchema([["Industries", "/industries/"], [i.title]], `/industries/${i.slug}/`)],
    body: `${pageHero({ trail: [["Industries", "/industries/"], [i.title]], kicker: "Industries", title: i.title, lead: i.short, image: i.image, alt: i.title })}
<section class="section"><div class="container detail-grid"><div class="prose">
<h2>Overview</h2><p>${esc(i.intro)}</p>
<h2>Common challenges</h2><ul class="checks">${i.challenges.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
<h2>How we help</h2><div class="offer-grid">${i.help.map((h) => `<div class="offer reveal"><h3>${esc(h)}</h3></div>`).join("")}</div>
<h2>Related services</h2><ul class="pills">${services.slice(0, 8).map((s) => `<li><a href="/services/${s.slug}/">${esc(s.title)}</a></li>`).join("")}</ul>
</div>${asideCard(`Working in ${i.title}?`, "Tell us about your systems and goals, and we will suggest how we can help.", industries.filter((o) => o !== i).slice(0, 6).map((o) => [o.title, `/industries/${o.slug}/`]), "Other industries")}</div></section>
${ctaBand()}`,
  });
}

// ---------- Company ----------
page("/about/", {
  title: "About Us", description: "TechDestin Inc. is an IT staffing and consulting company in Cedar Park, Texas, matching the right talent with great companies.",
  schema: [crumbSchema([["About"]], "/about/")],
  body: `${pageHero({ trail: [["About"]], kicker: "About TechDestin", title: "Where technology meets destiny", lead: "We take pride in matching the right talent with great companies and career opportunities in the IT industry. Our purpose is to accelerate results and add value to your business.", image: "exec-team", alt: "The TechDestin team gathered around a table" })}
<section class="section"><div class="container split">
<div class="split-body reveal"><h2>Who we are</h2><p>TechDestin Inc. is an IT consulting company based in Cedar Park, Texas. Our premium staffing service helps businesses grow by matching the right talent to their needs. We recruit, manage and retain professionals from across the country and place them in environments where they can succeed and grow.</p><p>Alongside staffing, we deliver technology services including application development, software consulting, cloud computing and DevOps.</p><p>Our management team has more than 15 years of combined expertise in consulting, software development, DevOps, cloud computing, outsourcing and premium staffing.</p></div>
<div class="split-media reveal">${img("leader-portrait", "A smiling professional in a blazer")}</div>
</div></section>
<section class="section section-soft"><div class="container"><div class="section-head reveal"><h2>Our core values</h2><p>The principles behind every placement and every project.</p></div>
<div class="values">${values.map(([t, d], i) => `<div class="value reveal">${icon(ICONS[["heart", "shield", "team", "eye"][i]])}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></div></section>
<section class="section"><div class="container"><div class="section-head reveal"><h2>Our teams</h2><p>Four teams work together to serve clients and consultants.</p></div>
<div class="tiles tiles-text tiles-4">${[["Recruiting", "Find, screen and support IT professionals.", "people"], ["Sales", "Understand client needs and shape the right engagement.", "team"], ["Business development", "Build long-term relationships with clients and partners.", "check"], ["IT solutions & software development", "Deliver projects in development, cloud and DevOps.", "code"]].map(([t, d, ic]) => `<div class="tile reveal"><div class="tile-body">${icon(ICONS[ic])}<h3>${t}</h3><p>${d}</p></div></div>`).join("")}</div></div></section>
<section class="section section-dark"><div class="container split reverse"><div class="split-media reveal">${img("austin", "Aerial view of the Austin skyline and Lady Bird Lake")}</div><div class="split-body reveal"><h2>Based in Cedar Park, Texas</h2><p>Our office is in Cedar Park, just north of Austin, one of the country's fastest-growing technology regions. From here we support clients and consultants across the United States.</p><p>${esc(company.street)}<br>${esc(company.city)}</p><a class="btn btn-primary" href="/contact/">Visit or contact us ${arrow}</a></div></div></section>
${ctaBand()}`,
});

page("/about/approach/", {
  title: "Our Approach", description: "How TechDestin works with clients and consultants: listening first, matching carefully and supporting every engagement.",
  schema: [crumbSchema([["About", "/about/"], ["Our approach"]], "/about/approach/")],
  body: `${pageHero({ trail: [["About", "/about/"], ["Our approach"]], kicker: "About", title: "Our approach", lead: "Good outcomes come from understanding people as well as technology.", image: "whiteboard", alt: "A consultant mapping out a plan on a whiteboard" })}
<section class="section"><div class="container"><div class="steps">${[["Listen first", "We start by understanding goals, constraints and the people involved."], ["Be honest", "We tell you what is realistic on timing, budget and skills."], ["Match carefully", "We put forward people and teams we would trust with our own work."], ["Stay involved", "We check in regularly and act quickly if something needs to change."]].map(([t, d]) => `<div class="step reveal"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></div></section>
<section class="section section-soft"><div class="container split"><div class="split-media reveal">${img("collab-laptop", "Colleagues working through a problem on a laptop")}</div><div class="split-body reveal"><h2>For clients</h2><p>A single point of contact, clear communication and people who are ready to contribute. Whether you need one specialist or a delivery team, the process is the same: understand, match, deliver and support.</p><a class="text-link" href="/services/">Explore our services ${arrow}</a></div></div></section>
<section class="section"><div class="container split reverse"><div class="split-media reveal">${img("mentor", "A mentor guiding a colleague at his workstation")}</div><div class="split-body reveal"><h2>For consultants</h2><p>We are with you every step of the way, from placement to mentoring and advanced-level programming guidance. Part of being a great place to work is giving you the tools and resources to develop and grow your career.</p><a class="text-link" href="/careers/">Explore careers ${arrow}</a></div></div></section>
${ctaBand()}`,
});

page("/why-techdestin/", {
  title: "Why TechDestin", description: "Why clients and IT professionals choose TechDestin for staffing and technology services.",
  schema: [crumbSchema([["Why TechDestin"]], "/why-techdestin/")],
  body: `${pageHero({ trail: [["Why TechDestin"]], kicker: "Why TechDestin", title: "A partner that cares how the work turns out", lead: "Experienced people, a straightforward process and a focus on lasting results.", image: "pro-window", alt: "A smiling professional standing by an office window" })}
<section class="section"><div class="container"><div class="tiles tiles-text">${[["Experienced leadership", "More than 15 years of combined management expertise in consulting, development, DevOps, cloud, outsourcing and staffing.", "team"], ["Staffing and delivery in one place", "Hire individuals, extend your team or hand over a project, all with one partner.", "people"], ["Careful screening", "Candidates are checked against the real requirements of the role.", "check"], ["Compliance handled", "Background checks, eligibility verification and onboarding paperwork are managed for you.", "shield"], ["Transparent communication", "Regular updates and honest answers about timing, cost and risk.", "eye"], ["Support after the start date", "We stay involved so placements and projects stay on track.", "heart"]].map(([t, d, ic]) => `<div class="tile reveal"><div class="tile-body">${icon(ICONS[ic])}<h3>${t}</h3><p>${d}</p></div></div>`).join("")}</div></div></section>
${ctaBand()}`,
});

// ---------- Careers ----------
const jobRow = (j) => `<a class="role reveal" href="/careers/jobs/${j.slug}/"><div><h3>${esc(j.title)}</h3><p>${esc(j.summary)}</p><ul class="role-meta"><li>${j.type}</li><li>${j.location}</li></ul></div><span class="btn btn-outline">View role ${arrow}</span></a>`;

page("/careers/", {
  title: "Careers", description: "IT careers at TechDestin: challenging projects across the US, competitive salaries, comprehensive benefits, mentoring and placement support.",
  schema: [crumbSchema([["Careers"]], "/careers/")],
  body: `${pageHero({ trail: [["Careers"]], kicker: "Careers", title: "Build your IT career with us", lead: "TechDestin is looking for talented people ready to tackle challenging projects in the IT industry across the US. We are an equal opportunity employer offering competitive salaries and comprehensive benefits.", image: "young-team", alt: "Three young professionals standing together", actions: `<div class="btn-row"><a class="btn btn-primary" href="/careers/open-roles/">View open roles ${arrow}</a><a class="btn btn-outline" href="mailto:${company.hrEmail}">Email your resume</a></div>` })}
<section class="section"><div class="container"><div class="section-head reveal"><h2>We are with you every step of the way</h2><p>Support that starts before your first day and continues throughout your career with us.</p></div>
<div class="tiles tiles-text">${[["Placement", "We match you with projects that fit your skills and goals, and prepare you for each interview.", "people"], ["Mentoring", "Guidance from experienced professionals as you settle into new teams and responsibilities.", "team"], ["Advanced-level programming", "Help building deeper technical skills in the tools and platforms clients use.", "code"]].map(([t, d, ic]) => `<div class="tile reveal"><div class="tile-body">${icon(ICONS[ic])}<h3>${t}</h3><p>${d}</p></div></div>`).join("")}</div></div></section>
<section class="section section-soft"><div class="container"><div class="section-head reveal"><h2>Current openings</h2><p>Interested in one of these roles? Email your resume to <a class="text-link" href="mailto:${company.hrEmail}">${company.hrEmail}</a>.</p></div><div class="role-list">${jobs.map(jobRow).join("")}</div></div></section>
<section class="section"><div class="container split"><div class="split-media reveal">${img("woman-laptop", "A professional working on a laptop in a shared office")}</div><div class="split-body reveal"><h2>Grow with the right support</h2><p>Part of being a great place to work is providing you with the tools and resources to develop and grow your career. By helping you find new opportunities, and attracting talent that reflects the diversity of our clients and communities, we keep growing together.</p><a class="btn btn-dark" href="/careers/consultant-support/">How we support consultants ${arrow}</a></div></div></section>
${ctaBand("Ready for your next role?", "Send your resume and tell us what you are looking for. A recruiter will be in touch.")}`,
});

page("/careers/open-roles/", {
  title: "Open Roles", description: "Current IT job openings at TechDestin, including software development, DevOps and Oracle DBA roles.",
  schema: [crumbSchema([["Careers", "/careers/"], ["Open roles"]], "/careers/open-roles/")],
  body: `${pageHero({ trail: [["Careers", "/careers/"], ["Open roles"]], kicker: "Careers", title: "Open roles", lead: `To apply, email your resume to ${company.hrEmail} with the job title in the subject line.` })}
<section class="section"><div class="container"><div class="role-list">${jobs.map(jobRow).join("")}</div>
<p class="reveal" style="margin-top:32px">Do not see the right role? We are always interested in talented IT professionals. <a class="text-link" href="mailto:${company.hrEmail}">Send us your resume</a></p></div></section>
${ctaBand("Questions about a role?", "Contact our recruiting team and we will be glad to help.")}`,
});

for (const j of jobs) {
  const subject = encodeURIComponent(`Application: ${j.title}`);
  page(`/careers/jobs/${j.slug}/`, {
    title: j.title, description: `${j.title} at TechDestin. ${j.summary}`,
    schema: [crumbSchema([["Careers", "/careers/"], ["Open roles", "/careers/open-roles/"], [j.title]], `/careers/jobs/${j.slug}/`), { "@context": "https://schema.org", "@type": "JobPosting", title: j.title, description: `<p>${j.about}</p><ul>${j.quals.map((q) => `<li>${q}</li>`).join("")}</ul>`, datePosted: "2026-12-01", employmentType: "FULL_TIME", hiringOrganization: { "@type": "Organization", name: company.legal, sameAs: SITE }, jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Cedar Park", addressRegion: "TX", addressCountry: "US" } } }],
    body: `${pageHero({ trail: [["Careers", "/careers/"], ["Open roles", "/careers/open-roles/"], [j.title]], kicker: "Open role", title: j.title, lead: j.summary, actions: `<ul class="job-facts"><li>${j.type}</li><li>${j.location}</li></ul><div class="btn-row"><a class="btn btn-primary" href="mailto:${company.hrEmail}?subject=${subject}">Apply by email ${arrow}</a></div>` })}
<section class="section"><div class="container detail-grid"><div class="prose">
<h2>About the role</h2><p>${esc(j.about)}</p>
<h2>Qualifications</h2><ul>${j.quals.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
<h2>How to apply</h2><p>If you are interested in this position, please email your resume to <a href="mailto:${company.hrEmail}?subject=${subject}">${company.hrEmail}</a> with “${esc(j.title)}” in the subject line.</p>
<p>TechDestin Inc. is an equal opportunity employer. All qualified applicants will receive consideration without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, disability, veteran status or any other protected characteristic.</p>
</div>${asideCard("Apply for this role", `Email your resume to ${company.hrEmail}.`, jobs.filter((o) => o !== j).map((o) => [o.title, `/careers/jobs/${o.slug}/`]), "Other openings").replace('href="/contact/">Contact us', `href="mailto:${company.hrEmail}?subject=${subject}">Apply by email`)}</div></section>`,
  });
}

page("/careers/consultant-support/", {
  title: "Consultant Support", description: "How TechDestin supports IT consultants with placement, mentoring and advanced-level programming guidance.",
  schema: [crumbSchema([["Careers", "/careers/"], ["Consultant support"]], "/careers/consultant-support/")],
  body: `${pageHero({ trail: [["Careers", "/careers/"], ["Consultant support"]], kicker: "Careers", title: "Support for our consultants", lead: "From your first conversation with a recruiter to your next project, we are with you every step of the way.", image: "mentor", alt: "A mentor helping a colleague" })}
<section class="section"><div class="container split"><div class="split-body reveal"><h2>Placement</h2><p>We take time to understand your skills, experience and goals, then match you with projects where you can do your best work. We help you prepare for client interviews and handle the paperwork so you can focus on the role.</p></div><div class="split-media reveal">${img("engineer-chair", "A consultant working on a laptop")}</div></div></section>
<section class="section section-soft"><div class="container split reverse"><div class="split-body reveal"><h2>Mentoring</h2><p>Experienced professionals offer guidance as you join new teams, take on new responsibilities and plan your next steps.</p></div><div class="split-media reveal">${img("consult-discuss", "Two colleagues talking through a problem")}</div></div></section>
<section class="section"><div class="container split"><div class="split-body reveal"><h2>Advanced-level programming</h2><p>We help consultants deepen their technical skills in the languages, platforms and tools that clients rely on, so you stay ready for the next opportunity.</p><a class="btn btn-dark" href="/careers/open-roles/">See open roles ${arrow}</a></div><div class="split-media reveal">${img("coding-dark", "A developer writing code across two monitors")}</div></div></section>
${ctaBand("Start the conversation", "Email your resume to our recruiting team and tell us what you are looking for.")}`,
});

// ---------- Insights ----------
page("/insights/", {
  title: "Insights", description: "Articles from TechDestin on IT staffing, DevOps, cloud migration and careers.",
  schema: [crumbSchema([["Insights"]], "/insights/")],
  body: `${pageHero({ trail: [["Insights"]], kicker: "Insights", title: "Insights", lead: "Practical articles on hiring, delivery and technology." })}
<section class="section"><div class="container"><div class="posts">${articles.map(postCard).join("")}</div></div></section>
${ctaBand()}`,
});

for (const a of articles) {
  const html = a.body.map(([t, c]) => (t === "ul" ? `<ul>${c.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<${t}>${esc(c)}</${t}>`)).join("\n");
  page(`/insights/${a.slug}/`, {
    title: a.title, description: a.excerpt, image: a.image,
    schema: [crumbSchema([["Insights", "/insights/"], [a.title]], `/insights/${a.slug}/`), { "@context": "https://schema.org", "@type": "Article", headline: a.title, datePublished: a.date, author: { "@type": "Organization", name: company.legal }, publisher: { "@type": "Organization", name: company.legal }, image: `${SITE}/images/${a.image}.webp` }],
    body: `<section class="page-hero"><div class="container">${crumbs([["Insights", "/insights/"], [a.title]])}<div style="max-width:860px"><p class="kicker">${fmtDate(a.date)} · TechDestin Team</p><h1>${esc(a.title)}</h1><p class="lead">${esc(a.excerpt)}</p></div><div class="article-hero">${img(a.image, "", { eager: true, sizes: "100vw" })}</div></div></section>
<section class="section"><div class="container"><article class="prose" style="margin-inline:auto">${html}</article></div></section>
<section class="section section-soft"><div class="container"><div class="section-head reveal"><h2>More insights</h2></div><div class="posts">${articles.filter((o) => o !== a).slice(0, 3).map(postCard).join("")}</div></div></section>`,
  });
}

// ---------- Contact ----------
page("/contact/", {
  title: "Contact Us", description: "Contact TechDestin in Cedar Park, Texas. Email info@techdestin.com for staffing and services, or hr@techdestin.com for careers.",
  schema: [crumbSchema([["Contact"]], "/contact/")],
  body: `${pageHero({ trail: [["Contact"]], kicker: "Contact", title: "Let's talk", lead: "Tell us about the role you need to fill, the project you are planning or the job you are looking for. We will get back to you within one business day." })}
<section class="section"><div class="container contact-grid">
<div class="contact-cards">
<div class="contact-card reveal"><h3>Staffing and services</h3><p><a href="mailto:${company.email}">${company.email}</a></p></div>
<div class="contact-card reveal"><h3>Careers and resumes</h3><p><a href="mailto:${company.hrEmail}">${company.hrEmail}</a></p></div>
<div class="contact-card reveal"><h3>Office</h3><p>${esc(company.street)}<br>${esc(company.city)}</p></div>
<div class="contact-card reveal"><h3>Business hours</h3><table class="hours">${company.hours.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join("")}</table></div>
</div>
<form class="form reveal" data-mailto="${company.email}" novalidate>
<h2>Send us a message</h2><p>Fill in the form and your email app will open with the message ready to send.</p>
<div class="field-row"><div class="field"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required></div><div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div></div>
<div class="field-row"><div class="field"><label for="f-company">Company</label><input id="f-company" name="company" autocomplete="organization"></div><div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div></div>
<div class="field"><label for="f-topic">How can we help?</label><select id="f-topic" name="topic"><option>Hire IT talent</option><option>Start a project</option><option>Careers</option><option>Partnership</option><option>General enquiry</option></select></div>
<div class="field"><label for="f-message">Message</label><textarea id="f-message" name="message" required></textarea></div>
<button class="btn btn-dark" type="submit">Send message ${arrow}</button>
<p class="form-note form-status" role="status" aria-live="polite">Careers messages go to ${company.hrEmail}; everything else goes to ${company.email}.</p>
</form>
</div></section>
<section class="section-tight" style="padding-top:0"><div class="container"><iframe class="map" title="Map of the TechDestin office in Cedar Park, Texas" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=15&output=embed"></iframe></div></section>`,
});

page("/faq/", {
  title: "FAQ", description: "Answers to common questions about TechDestin's IT staffing, services and careers.",
  schema: [crumbSchema([["FAQ"]], "/faq/"), faqSchema([...homeFaqs, ...services[0].faqs])],
  body: `${pageHero({ trail: [["FAQ"]], kicker: "FAQ", title: "Frequently asked questions", lead: "Quick answers about working with TechDestin." })}
${faqBlock(homeFaqs, "General")}
${faqBlock(services[0].faqs, "Staffing")}
${faqBlock([["How do I apply?", `Email your resume to ${company.hrEmail} with the role you are interested in.`], ["Do you offer benefits?", "We offer competitive salaries and comprehensive benefits. Details depend on the role and engagement type."], ["Do you support consultants after placement?", "Yes. We offer placement support, mentoring and advanced-level programming guidance."]], "Careers")}
${ctaBand()}`,
});

// ---------- Legal ----------
const legal = (url, title, lead, sections) => page(url, {
  title, description: `${title} for the TechDestin website.`, schema: [crumbSchema([[title]], url)],
  body: `${pageHero({ trail: [[title]], title, lead })}<section class="section"><div class="container"><div class="prose">${sections.map(([h, p]) => `<h2>${esc(h)}</h2>${[].concat(p).map((x) => `<p>${esc(x)}</p>`).join("")}`).join("")}<p><em>Last updated: December 2026.</em></p></div></div></section>`,
});
legal("/privacy-policy/", "Privacy Policy", "How TechDestin collects, uses and protects personal information.", [
  ["Information we collect", ["We collect information you choose to give us, such as your name, email address, phone number, resume and message when you contact us or apply for a role.", "Like most websites, our hosting provider may record basic technical information such as your browser type and IP address to keep the site secure and working."]],
  ["How we use information", ["We use your information to respond to enquiries, consider you for roles, provide our services and meet legal obligations. We do not sell your personal information."]],
  ["Sharing", ["With your consent, we may share candidate information with clients for specific roles. We may share information with service providers who help us operate our business, under appropriate confidentiality terms, or when required by law."]],
  ["Retention and security", ["We keep information only as long as needed for the purposes above and take reasonable measures to protect it."]],
  ["Your choices", [`You can ask us to access, correct or delete your personal information by emailing ${company.email}.`]],
  ["Contact", [`${company.legal}, ${company.street}, ${company.city}. Email: ${company.email}.`]],
]);
legal("/terms/", "Terms of Use", "The terms that apply when you use this website.", [
  ["Use of this website", ["This website provides general information about TechDestin and our services. By using it, you agree to these terms."]],
  ["No professional advice", ["Content on this site is for general information and does not create a client relationship or constitute professional advice."]],
  ["Intellectual property", ["The TechDestin name, logo and site content belong to TechDestin Inc. or its licensors. Photographs are used under the Unsplash License."]],
  ["Links", ["We may link to other websites. We are not responsible for their content or practices."]],
  ["Limitation of liability", ["The site is provided as is. To the extent permitted by law, TechDestin is not liable for losses arising from its use."]],
  ["Changes", ["We may update these terms from time to time. The latest version will always be on this page."]],
]);
legal("/accessibility/", "Accessibility", "Our commitment to an accessible website.", [
  ["Our commitment", ["We want everyone to be able to use this website. We aim to follow the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA."]],
  ["What we do", ["We use clear headings, descriptive links, sufficient colour contrast, keyboard-friendly navigation and text alternatives for images. Animations respect your device's reduced-motion setting."]],
  ["Feedback", [`If you have difficulty using any part of this site, please email ${company.email} and we will help.`]],
]);
legal("/equal-opportunity/", "Equal Opportunity", "TechDestin is an equal opportunity employer.", [
  ["Our commitment", ["TechDestin Inc. is an equal opportunity employer. We consider all qualified applicants without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, veteran status or any other characteristic protected by law."]],
  ["Accommodations", [`If you need an accommodation during the application process, please email ${company.hrEmail}.`]],
]);

// ---------- Sitemap & 404 ----------
function finalPages() {
  const groups = [
    ["Company", ["/", "/about/", "/about/approach/", "/why-techdestin/", "/faq/", "/contact/"]],
    ["Services", pages.filter((p) => p.url.startsWith("/services/")).map((p) => p.url)],
    ["Staffing", [...pages.filter((p) => p.url.startsWith("/staffing/")).map((p) => p.url), ...pages.filter((p) => p.url.startsWith("/roles/")).map((p) => p.url)]],
    ["Industries", pages.filter((p) => p.url.startsWith("/industries/")).map((p) => p.url)],
    ["Careers", pages.filter((p) => p.url.startsWith("/careers/")).map((p) => p.url)],
    ["Insights", pages.filter((p) => p.url.startsWith("/insights/")).map((p) => p.url)],
    ["Legal", ["/privacy-policy/", "/terms/", "/accessibility/", "/equal-opportunity/"]],
  ];
  const titleOf = (u) => (pages.find((p) => p.url === u) || {}).title || u;
  page("/sitemap/", {
    title: "Sitemap", description: "All pages on the TechDestin website.",
    body: `${pageHero({ trail: [["Sitemap"]], title: "Sitemap" })}<section class="section"><div class="container sitemap">${groups.map(([g, urls]) => `<div><h2>${g}</h2><ul>${urls.map((u) => `<li><a href="${u}">${esc(titleOf(u))}</a></li>`).join("")}</ul></div>`).join("")}</div></section>`,
  });
  page("/404", {
    title: "Page not found", description: "The page you are looking for could not be found.", file: "404.html",
    body: `${pageHero({ trail: [["Page not found"]], title: "Page not found", lead: "The page you are looking for may have moved or no longer exists.", actions: `<div class="btn-row"><a class="btn btn-primary" href="/">Back to home ${arrow}</a><a class="btn btn-outline" href="/sitemap/">View sitemap</a></div>` })}`,
  });
}
finalPages();

// ---------- Write ----------
for (const p of pages) {
  const file = p.file ? path.join(OUT, p.file) : path.join(OUT, p.url, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, layout(p));
}
const today = "2026-12-26";
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.file).map((p) => `<url><loc>${SITE}${p.url}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages`);
