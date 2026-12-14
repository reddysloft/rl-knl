/* ============================================================
   Reddy's Loft — site scripts
   - Injects shared header & footer (edit once, applies everywhere)
   - Mobile menu, active link, scrolled header, scroll reveal
   - Contact form (mailto fallback)
   ============================================================ */

/* ---- 1. EDIT YOUR SITE DETAILS HERE ---------------------- */
const SITE = {
  name: "Reddy's Loft",       // Your loft name
  logo: "images/logo.png",     // Path to your logo image
  tagline: "Racing Pigeons",   // Small text under the logo
  email: "reddysloft@gmail.com",
  phone: "+00 000 000 0000",
  location: "Kurnool, Andhra Pradesh, INDIA",
  socials: {
    facebook: "#",   // paste your Facebook page URL
    instagram: "https://www.instagram.com/reddysloft/",
  },
};

/* Navigation items (label -> file) */
const NAV = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  { label: "Pigeons", href: "pigeons.html" },
  { label: "Results", href: "results.html" },
  { label: "For Sale", href: "for-sale.html" },
  { label: "News", href: "news.html" },
  { label: "Contact", href: "contact.html" },
];

/* A phone is only "real" once it contains a non-zero digit
   (so the +00 000... placeholder is treated as not set). */
function hasPhone() {
  return /[1-9]/.test(SITE.phone || "");
}

/* ---- 2. BUILD HEADER ------------------------------------- */
function currentPage() {
  const path = window.location.pathname.split("/").pop();
  return path && path.length ? path : "index.html";
}

function buildHeader() {
  const active = currentPage();
  const links = NAV.map(
    (n) =>
      `<li><a href="${n.href}" class="${
        n.href === active ? "active" : ""
      }">${n.label}</a></li>`
  ).join("");

  return `
  <header class="site-header" id="siteHeader">
    <nav class="nav">
      <a href="index.html" class="brand" aria-label="${SITE.name} home">
        <img class="brand-logo" src="${SITE.logo}" alt="${SITE.name}" />
        <span class="brand-text">
          ${SITE.name}
          <span class="brand-sub">${SITE.tagline}</span>
        </span>
      </a>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">
        ${links}
        <li class="nav-cta"><a href="contact.html" class="btn btn--primary" style="color:var(--black)">Get in Touch</a></li>
      </ul>
    </nav>
  </header>`;
}

/* ---- 3. BUILD FOOTER ------------------------------------- */
function buildFooter() {
  const year = new Date().getFullYear();
  const quickLinks = NAV.map(
    (n) => `<li><a href="${n.href}">${n.label}</a></li>`
  ).join("");

  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand">
            <img class="brand-logo" src="${SITE.logo}" alt="${SITE.name}" />
            <span class="brand-text">${SITE.name}<span class="brand-sub">${SITE.tagline}</span></span>
          </a>
          <p>Dedicated to breeding and racing champion pigeons. Quality bloodlines, proven results, and a lifelong passion for the sport.</p>
          <div class="socials">
            <a href="${SITE.socials.facebook}" target="_blank" rel="noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H17V3.6c-.3 0-1.3-.1-2.45-.1-2.42 0-4.05 1.48-4.05 4.2v2.2H7.7V13h2.8v8h3z"/></svg>
            </a>
            <a href="${SITE.socials.instagram}" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <ul>${quickLinks}</ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            ${hasPhone() ? `<li><a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a></li>` : ""}
            <li><span style="color:var(--grey-500)">${SITE.location}</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${year} ${SITE.name}. All rights reserved.</span>
        <span>Designed with passion for the sport of pigeon racing.</span>
      </div>
    </div>
  </footer>`;
}

/* ---- 4. INIT --------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  // Inject header
  const headerMount = document.getElementById("header");
  if (headerMount) headerMount.outerHTML = buildHeader();

  // Inject footer
  const footerMount = document.getElementById("footer");
  if (footerMount) footerMount.outerHTML = buildFooter();

  // Fill contact placeholders if present
  document.querySelectorAll("[data-site-email]").forEach((el) => {
    el.textContent = SITE.email;
    if (el.tagName === "A") el.href = "mailto:" + SITE.email;
  });
  document.querySelectorAll("[data-site-phone]").forEach((el) => {
    if (!hasPhone()) {
      // Hide the whole phone row until a real number is added
      const row = el.closest(".info-item") || el;
      row.style.display = "none";
      return;
    }
    el.textContent = SITE.phone;
    if (el.tagName === "A") el.href = "tel:" + SITE.phone.replace(/\s/g, "");
  });
  document.querySelectorAll("[data-site-location]").forEach((el) => {
    el.textContent = SITE.location;
  });

  // Mobile menu
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.classList.remove("open");
      })
    );
  }

  // Scrolled header
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Collapsible card grids: show N cards, "View All" reveals the rest
  document.querySelectorAll("[data-collapsible]").forEach((grid) => {
    const limit = parseInt(grid.dataset.collapsible, 10) || 4;
    const label = grid.dataset.label || "";
    const cards = Array.from(grid.children);
    if (cards.length <= limit) return;

    const hideExtra = (hide) => {
      cards.forEach((c, i) => {
        if (i >= limit) c.classList.toggle("card-hidden", hide);
      });
    };
    hideExtra(true);

    const wrap = document.createElement("div");
    wrap.className = "view-all-wrap";

    if (grid.dataset.viewall) {
      // Link to a dedicated listing page
      const link = document.createElement("a");
      link.className = "btn btn--ghost";
      link.href = grid.dataset.viewall;
      link.textContent = ("View All " + label).trim() + " \u2192";
      wrap.appendChild(link);
    } else {
      // Expand/collapse inline
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--ghost";
      const moreText = ("View All " + label + " (" + cards.length + ")").trim();
      btn.textContent = moreText;
      let expanded = false;
      btn.addEventListener("click", () => {
        expanded = !expanded;
        hideExtra(!expanded);
        btn.textContent = expanded ? "View Less" : moreText;
      });
      wrap.appendChild(btn);
    }

    grid.after(wrap);
  });

  // Results distance filters (auto-built per results table)
  document.querySelectorAll("table.results").forEach((table) => {
    const body = table.tBodies[0];
    if (!body) return;
    const rows = Array.from(body.rows).filter(
      (r) => !r.classList.contains("group")
    );
    const dists = [];
    rows.forEach((r) => {
      const d = r.cells[1] ? r.cells[1].textContent.trim() : "";
      if (d && dists.indexOf(d) === -1) dists.push(d);
    });
    if (dists.length <= 1) return;
    dists.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));

    const wrap = table.closest(".table-wrap");
    if (!wrap) return;

    const bar = document.createElement("div");
    bar.className = "results-filters";
    const makeBtn = (label, val, active) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filter-btn" + (active ? " active" : "");
      b.textContent = label;
      b.dataset.km = val;
      return b;
    };
    bar.appendChild(makeBtn("All", "all", true));
    dists.forEach((d) => bar.appendChild(makeBtn(d, d, false)));
    wrap.parentNode.insertBefore(bar, wrap);

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const km = btn.dataset.km;
      bar.querySelectorAll(".filter-btn").forEach((x) =>
        x.classList.toggle("active", x === btn)
      );
      rows.forEach((r) => {
        const d = r.cells[1] ? r.cells[1].textContent.trim() : "";
        r.style.display = km === "all" || d === km ? "" : "none";
      });
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((r) => io.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add("visible"));
  }

  // Contact form -> submits to Formspree (lands in your inbox)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const label = btn ? btn.textContent : "";
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Sending...";
      }
      if (status) {
        status.textContent = "";
        status.className = "form-status";
      }

      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          form.reset();
          if (status) {
            status.textContent = "✓ Thank you! Your message has been sent.";
            status.classList.add("ok");
          }
        } else {
          const data = await res.json().catch(() => ({}));
          const msg =
            data && data.errors
              ? data.errors.map((x) => x.message).join(", ")
              : "Sorry, something went wrong. Please email us directly at " +
                SITE.email + ".";
          if (status) {
            status.textContent = msg;
            status.classList.add("err");
          }
        }
      } catch (err) {
        if (status) {
          status.textContent =
            "Network error. Please try again, or email us directly at " +
            SITE.email + ".";
          status.classList.add("err");
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = label;
        }
      }
    });
  }
});
