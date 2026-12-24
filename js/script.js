/* ==========================================================
   KAPEEKA HIGH SCHOOL — LUWEERO
   Header · Footer · Banner · Socials · Forms · Motion
   ========================================================== */
(function () {
  "use strict";

  /* ⚙️ EDIT ONLY THIS BLOCK — your school's real info */
  const SCHOOL = {
    name: "Kapeeka",
    sub: "High School · Luweero",
    motto: "We Embrace Victory",
    phone: "+256 774 571 337",
    tel: "+256704571337",
    email: "kapeekahighschool2027@gmail.com",
    address: "P.O. Box 171032, Luweero",
    wa: "256775323025",
    formspree: "",                        // optional: paste https://formspree.io/f/xxxx
    social: { facebook: "", tiktok: "", instagram: "", youtube: "" },
    announcement: {
      active: true,
      text: "Admissions for 2027 are now open — limited slots per class",
      link: "admissions.html",
    },
    nav: [
      ["index.html", "Home"],
      ["about.html", "About"],
      ["academics.html", "Academics"],
      ["staff.html", "Staff"],
      ["admissions.html", "Admissions"],
      ["fees.html", "Fees"],
      ["calendar.html", "Calendar"],
      ["news.html", "News"],
      ["gallery.html", "Gallery"],
      ["contact.html", "Contact"],
    ],
  };
  /* ======================================================= */

  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const CREST = `<img class="crest" src="images/Screenshot 2026-12-16 054413.png" alt="Kapeeka High School Logo">`;

  const ICON_PHONE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h4l2 5-2.5 1.5a12 12 0 0 0 6 6L15 14l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1Z"/></svg>`;
  const ICON_MAIL = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
  const ICON_PIN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>`;

  /* 1. Fonts */
  if (!document.querySelector("link[data-fonts]")) {
    const pre = document.createElement("link");
    pre.rel = "preconnect";
    pre.href = "https://fonts.gstatic.com";
    pre.crossOrigin = "anonymous";
    const f = document.createElement("link");
    f.rel = "stylesheet";
    f.dataset.fonts = "1";
    f.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap";
    document.head.append(pre, f);
  }

  /* 2. Header */
  function buildHeader() {
    const header = document.querySelector("header.navbar, header.site-header");
    if (!header) return;
    const links = SCHOOL.nav.map(([href, label]) =>
      `<a href="${href}" class="${href.toLowerCase() === page ? "active" : ""}">${label}</a>`
    ).join("");
    const banner = SCHOOL.announcement && SCHOOL.announcement.active
      ? `<div class="announce" id="announceBar">
           <a href="${SCHOOL.announcement.link}">${SCHOOL.announcement.text}</a>
           <button type="button" aria-label="Close announcement" onclick="this.parentElement.remove()">✕</button>
         </div>` : "";
    header.className = "site-header";
    header.innerHTML = `
      ${banner}
      <div class="topbar">
        <div class="topbar-inner">
          <span>${SCHOOL.address} · ${SCHOOL.motto}</span>
          <div class="topbar-contact">
            <a href="tel:${SCHOOL.tel}">${ICON_PHONE}${SCHOOL.phone}</a>
            <a href="mailto:${SCHOOL.email}">${ICON_MAIL}${SCHOOL.email}</a>
          </div>
        </div>
      </div>
      <div class="header-inner">
        <a class="brand" href="index.html">
          ${CREST}
          <span>
            <span class="brand-name">${SCHOOL.name}</span>
            <span class="brand-sub">${SCHOOL.sub}</span>
          </span>
        </a>
        <button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <nav class="site-nav">
          ${links}
          <a href="admissions.html" class="nav-cta">Apply Now</a>
        </nav>
      </div>`;
    const btn = header.querySelector(".menu-toggle");
    const nav = header.querySelector(".site-nav");
    btn.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", nav.classList.toggle("open"));
    });
  }

  /* 3. Footer */
  function buildFooter() {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const s = SCHOOL.social || {};
    const social = [
      s.facebook && `<a href="${s.facebook}" target="_blank" rel="noopener" title="Facebook">f</a>`,
      s.tiktok && `<a href="${s.tiktok}" target="_blank" rel="noopener" title="TikTok">♪</a>`,
      s.instagram && `<a href="${s.instagram}" target="_blank" rel="noopener" title="Instagram">◎</a>`,
      s.youtube && `<a href="${s.youtube}" target="_blank" rel="noopener" title="YouTube">▶</a>`,
      `<a href="https://wa.me/${SCHOOL.wa}" target="_blank" rel="noopener" title="WhatsApp">◉</a>`,
    ].filter(Boolean).join("");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            ${CREST}
            <span>
              <span class="brand-name">${SCHOOL.name}</span>
              <span class="brand-sub">${SCHOOL.sub}</span>
            </span>
          </a>
          <p>Nurturing confident, disciplined and victorious learners through
             quality education in Luweero.</p>
          ${social ? `<div class="social-row">${social}</div>` : ""}
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="academics.html">Academics</a></li>
            <li><a href="staff.html">Our Staff</a></li>
            <li><a href="admissions.html">Admissions</a></li>
            <li><a href="fees.html">School Fees</a></li>
          </ul>
        </div>
        <div>
          <h4>School Life</h4>
          <ul>
            <li><a href="calendar.html">Term Calendar</a></li>
            <li><a href="news.html">News &amp; Events</a></li>
            <li><a href="gallery.html">Photo Gallery</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="admissions.html">Apply Online</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="#">${ICON_PIN} ${SCHOOL.address}</a></li>
            <li><a href="tel:${SCHOOL.tel}">${ICON_PHONE} ${SCHOOL.phone}</a></li>
            <li><a href="mailto:${SCHOOL.email}">${ICON_MAIL} ${SCHOOL.email}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${SCHOOL.name} ${SCHOOL.sub}. All rights reserved.</span>
        <span>${SCHOOL.motto}</span>
      </div>`;
  }

  /* 4. Reveal on scroll */
  function initReveal() {
    const targets = document.querySelectorAll(
      ".section h2, .section .subtitle, .card, .step, .news-card, .form-card, .gallery-grid img, .stat, .quote, .slider, .page-header h1, .page-header p, .staff, .term-block, .fees-table, .term-note"
    );
    targets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(i * 0.05, 0.4)}s`;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach((el) => io.observe(el));
  }

  /* 5. Counters */
  function initCounters() {
    const counters = document.querySelectorAll(".stat-number[data-target]");
    if (!counters.length) return;
    const run = (el) => {
      const target = parseFloat(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || "";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.textContent = target.toLocaleString() + suffix;
        return;
      }
      const start = performance.now(), dur = 1500;
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  }

  /* 6. Testimonial slider */
  function initSlider() {
    const slides = document.querySelectorAll(".slider .slide");
    const dotsBox = document.querySelector(".slider-dots");
    if (!slides.length) return;
    let current = 0;
    const show = (i) => {
      slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
      if (dotsBox) [...dotsBox.children].forEach((d, idx) => d.classList.toggle("active", idx === i));
      current = i;
    };
    if (dotsBox) {
      dotsBox.innerHTML = "";
      slides.forEach((_, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", `Testimonial ${i + 1}`);
        b.addEventListener("click", () => show(i));
        dotsBox.appendChild(b);
      });
    }
    show(0);
    setInterval(() => show((current + 1) % slides.length), 5000);
  }

  /* 7. Sticky header + floating actions */
  function initScroll() {
    const header = document.querySelector(".site-header");
    const box = document.createElement("div");
    box.className = "float-actions";
    box.innerHTML = `
      <a class="float-btn float-whatsapp" target="_blank" rel="noopener"
         href="https://wa.me/${SCHOOL.wa}?text=${encodeURIComponent("Hello " + SCHOOL.name + ", I would like to enquire about admissions.")}"
         title="Chat on WhatsApp">💬</a>
      <a class="float-btn float-call" href="tel:${SCHOOL.tel}" title="Call us">📞</a>
      <button class="float-btn float-top" id="backToTop" type="button" title="Back to top">↑</button>`;
    document.body.appendChild(box);
    const top = box.querySelector("#backToTop");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 30);
      top.classList.toggle("show", window.scrollY > 320);
    }, { passive: true });
    top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* 8. Gallery lightbox */
  function initLightbox() {
    document.addEventListener("click", (e) => {
      const img = e.target.closest(".gallery-grid img");
      if (!img) return;
      const ov = document.createElement("div");
      ov.style.cssText = "position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(8,18,40,.94);cursor:zoom-out;";
      const big = document.createElement("img");
      big.src = img.src;
      big.alt = img.alt || "";
      big.style.cssText = "max-width:94vw;max-height:92vh;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,.7);";
      ov.appendChild(big);
      document.body.appendChild(ov);
      ov.addEventListener("click", () => ov.remove());
      document.addEventListener("keydown", function esc(ev) {
        if (ev.key === "Escape") { ov.remove(); document.removeEventListener("keydown", esc); }
      });
    });
  }

  /* 9. Forms */
  function initForms() {
    document.querySelectorAll("form.js-form").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const type = form.dataset.type || "enquiry";
        const status = form.querySelector(".form-status");
        const data = {};
        new FormData(form).forEach((v, k) => (data[k] = v));
        const lines = [`*${type.toUpperCase()} — ${SCHOOL.name}*`];
        Object.entries(data).forEach(([k, v]) => { if (String(v).trim()) lines.push(`${k}: ${v}`); });
        const text = lines.join("\n");

        if (SCHOOL.formspree) {
          try {
            const res = await fetch(SCHOOL.formspree, {
              method: "POST",
              headers: { Accept: "application/json" },
              body: new FormData(form),
            });
            if (res.ok) {
              if (status) { status.className = "form-status ok"; status.textContent = "✅ Submitted successfully. We will contact you soon."; }
              form.reset(); return;
            }
          } catch (_) {}
        }
        const wa = `https://wa.me/${SCHOOL.wa}?text=${encodeURIComponent(text)}`;
        window.open(wa, "_blank");
        if (status) {
          status.className = "form-status ok";
          status.textContent = "✅ Opening WhatsApp with your details — press Send to finish.";
        }
        form.reset();
      });
    });
  }

  /* 10. Print buttons */
  function initPrint() {
    document.querySelectorAll("[data-print]").forEach((b) =>
      b.addEventListener("click", () => window.print())
    );
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    buildHeader(); buildFooter(); initReveal(); initCounters();
    initSlider(); initScroll(); initLightbox(); initForms(); initPrint();
  });
})();