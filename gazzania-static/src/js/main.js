/* ==========================================================================
   Gazzania Boutique Hotel — Global Interactions
   Header/footer markup is inlined directly in this file (rather than fetched
   from separate .html files) so every page works correctly whether it's
   opened directly from disk (double-click) or served from a web host.
   Also handles: mobile nav, dark mode, sticky header, scroll reveal
   animations, back-to-top button, and lazy image fade-in.
   ========================================================================== */

const HEADER_HTML = `
<header class="site-header sticky top-0 z-50 bg-beige-50/95 backdrop-blur-sm transition-shadow duration-300 dark:bg-forest-900/95">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
    <a href="index.html" class="flex items-center gap-3">
      <img src="images/gazzania-logo.jpg" alt="Gazzania Boutique Hotel logo" class="h-11 w-11 rounded-full object-cover shadow-soft" />
      <span class="flex flex-col leading-tight">
        <span class="font-poppins text-lg font-semibold tracking-wide text-forest dark:text-beige-50">Gazzania</span>
        <span class="text-[11px] uppercase tracking-[0.25em] text-gold-dark">Boutique Hotel</span>
      </span>
    </a>

    <nav class="hidden items-center gap-8 lg:flex">
      <a href="index.html" class="nav-link text-forest dark:text-beige-100">Home</a>
      <a href="about.html" class="nav-link text-forest dark:text-beige-100">About</a>
      <a href="rooms.html" class="nav-link text-forest dark:text-beige-100">Rooms</a>
      <a href="activities.html" class="nav-link text-forest dark:text-beige-100">Activities</a>
      <a href="menu.html" class="nav-link text-forest dark:text-beige-100">Menu</a>
      <a href="gallery.html" class="nav-link text-forest dark:text-beige-100">Gallery</a>
      <a href="announcements.html" class="nav-link text-forest dark:text-beige-100">News</a>
      <a href="contact.html" class="nav-link text-forest dark:text-beige-100">Contact</a>
    </nav>

    <div class="flex items-center gap-3">
      <button id="darkModeToggle" aria-label="Toggle dark mode" class="rounded-full p-2 text-forest transition hover:bg-forest/10 dark:text-beige-100 dark:hover:bg-beige-50/10">
        <svg id="iconSun" class="hidden h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1.5M12 19.5V21M4.5 12H3M21 12h-1.5M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1M12 7.5A4.5 4.5 0 1 0 12 16.5 4.5 4.5 0 0 0 12 7.5Z"/></svg>
        <svg id="iconMoon" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>
      </button>
      <a href="rooms.html" class="hidden rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-beige-50 transition hover:bg-gold hover:text-forest md:inline-flex">Book Now</a>
      <button id="menuToggle" aria-label="Toggle menu" aria-expanded="false" class="rounded-full p-2 text-forest hover:bg-forest/10 dark:text-beige-100 lg:hidden">
        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </div>
  </div>

  <nav id="mobileMenu" class="flex flex-col gap-1 border-t border-forest/10 bg-beige-50 px-6 dark:bg-forest-900 lg:hidden">
    <a href="index.html" class="nav-link py-3 text-forest dark:text-beige-100">Home</a>
    <a href="about.html" class="nav-link py-3 text-forest dark:text-beige-100">About</a>
    <a href="rooms.html" class="nav-link py-3 text-forest dark:text-beige-100">Rooms</a>
    <a href="activities.html" class="nav-link py-3 text-forest dark:text-beige-100">Activities</a>
    <a href="menu.html" class="nav-link py-3 text-forest dark:text-beige-100">Menu</a>
    <a href="gallery.html" class="nav-link py-3 text-forest dark:text-beige-100">Gallery</a>
    <a href="announcements.html" class="nav-link py-3 text-forest dark:text-beige-100">News</a>
    <a href="contact.html" class="nav-link py-3 text-forest dark:text-beige-100">Contact</a>
    <a href="rooms.html" class="my-3 rounded-full bg-forest px-5 py-2.5 text-center text-sm font-semibold text-beige-50">Book Now</a>
  </nav>
</header>`;

const FOOTER_HTML = `
<footer class="bg-forest-900 text-beige-100">
  <div class="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-4 lg:px-10">
    <div>
      <div class="flex items-center gap-3">
        <img src="images/gazzania-logo.jpg" alt="Gazzania Boutique Hotel logo" class="h-11 w-11 rounded-full bg-beige-50 object-cover shadow-soft" />
        <div class="flex flex-col">
          <span class="font-poppins text-lg font-semibold text-beige-50">Gazzania Boutique Hotel</span>
          <span class="text-[11px] uppercase tracking-widest text-beige-100/50">Taruna Investments · Trading Name</span>
        </div>
      </div>
      <p class="mt-4 text-sm leading-relaxed text-beige-100/70">
        Comfort, elegance and warm Zimbabwean hospitality in the heart of Kwekwe.
      </p>
      <div class="mt-5 flex items-center gap-2 text-sm text-gold">
        <span>⭐ 4.1 / 5</span>
        <span class="text-beige-100/50">· 78+ reviews</span>
      </div>
    </div>

    <div>
      <h4 class="mb-4 font-poppins text-sm font-semibold uppercase tracking-[0.2em] text-gold">Quick Links</h4>
      <ul class="space-y-2.5 text-sm text-beige-100/80">
        <li><a href="about.html" class="transition hover:text-gold">About</a></li>
        <li><a href="rooms.html" class="transition hover:text-gold">Rooms</a></li>
        <li><a href="gallery.html" class="transition hover:text-gold">Gallery</a></li>
        <li><a href="activities.html" class="transition hover:text-gold">Activities</a></li>
        <li><a href="contact.html" class="transition hover:text-gold">Contact</a></li>
      </ul>
    </div>

    <div>
      <h4 class="mb-4 font-poppins text-sm font-semibold uppercase tracking-[0.2em] text-gold">Contact</h4>
      <ul class="space-y-2.5 text-sm text-beige-100/80">
        <li>570 Chicago, Kwekwe, Zimbabwe</li>
        <li><a href="tel:0779856907" class="transition hover:text-gold">077 985 6907</a></li>
        <li><a href="mailto:info@gazzaniahotel.co.zw" class="transition hover:text-gold">info@gazzaniahotel.co.zw</a></li>
      </ul>
    </div>

    <div>
      <h4 class="mb-4 font-poppins text-sm font-semibold uppercase tracking-[0.2em] text-gold">Follow Us</h4>
      <div class="flex gap-3">
        <a href="https://www.facebook.com/search/top?q=Gazzania%20Boutique%20Hotel%20Kwekwe" target="_blank" rel="noopener" aria-label="Facebook" class="flex h-10 w-10 items-center justify-center rounded-full bg-beige-50/10 transition hover:bg-gold hover:text-forest-900">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z"/></svg>
        </a>
        <a href="https://www.instagram.com/explore/tags/gazzaniaboutiquehotel/" target="_blank" rel="noopener" aria-label="Instagram" class="flex h-10 w-10 items-center justify-center rounded-full bg-beige-50/10 transition hover:bg-gold hover:text-forest-900">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 3.3.15 4.8 1.7 4.9 4.9.07 1.3.07 1.6.07 4.8s0 3.6-.07 4.9c-.1 3.2-1.6 4.8-4.9 4.9-1.3.07-1.6.07-4.9.07s-3.6 0-4.9-.07c-3.3-.15-4.8-1.7-4.9-4.9C2.14 15.6 2.14 15.3 2.14 12s0-3.6.07-4.9c.1-3.2 1.6-4.8 4.9-4.9C8.4 2.2 8.7 2.2 12 2.2Zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2Zm0 10.9a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6Zm6.9-11.1a1.5 1.5 0 1 1-3.1 0 1.5 1.5 0 0 1 3.1 0Z"/></svg>
        </a>
        <a href="https://www.tiktok.com/search?q=Gazzania%20Boutique%20Hotel%20Kwekwe" target="_blank" rel="noopener" aria-label="TikTok" class="flex h-10 w-10 items-center justify-center rounded-full bg-beige-50/10 transition hover:bg-gold hover:text-forest-900">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16.6 5.8a4.8 4.8 0 0 1-3.3-1.3v9.4a5.6 5.6 0 1 1-4.8-5.5v2.4a3.2 3.2 0 1 0 2.3 3.1V2h2.5a4.8 4.8 0 0 0 3.3 3.8v2.4a7.3 7.3 0 0 1-3.3-1V5.8Z"/></svg>
        </a>
        <a href="https://www.linkedin.com/search/results/companies/?keywords=Gazzania%20Boutique%20Hotel" target="_blank" rel="noopener" aria-label="LinkedIn" class="flex h-10 w-10 items-center justify-center rounded-full bg-beige-50/10 transition hover:bg-gold hover:text-forest-900">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z"/></svg>
        </a>
        <a href="https://wa.me/263779856907" aria-label="WhatsApp" class="flex h-10 w-10 items-center justify-center rounded-full bg-beige-50/10 transition hover:bg-gold hover:text-forest-900">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.1 1.1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.2.1.4 0 .6-.1.2-.2.3-.4.5l-.5.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.2.5.1.7-.1l.7-.8c.2-.3.4-.2.7-.1.3.1 1.7.8 2 1 .3.1.5.2.5.3.1.2.1.6-.1 1.2Z"/></svg>
        </a>
      </div>
      <button id="backToTop" aria-label="Back to top" class="mt-8 flex h-11 w-11 items-center justify-center rounded-full bg-gold text-forest-900 shadow-soft transition hover:-translate-y-1 fixed bottom-6 right-6">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>
      </button>
    </div>
  </div>

  <div class="border-t border-beige-50/10 py-6 text-center text-xs text-beige-100/60">
    © <span id="year"></span> Taruna Investments <span class="text-beige-100/40">t/a</span> Gazzania Boutique Hotel, Kwekwe. All rights reserved.
  </div>
</footer>`;

function injectLayout() {
  const headerMount = document.querySelector("#site-header");
  const footerMount = document.querySelector("#site-footer");
  if (headerMount) headerMount.innerHTML = HEADER_HTML;
  if (footerMount) footerMount.innerHTML = FOOTER_HTML;
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });
}

function initDarkMode() {
  const toggle = document.getElementById("darkModeToggle");
  const sun = document.getElementById("iconSun");
  const moon = document.getElementById("iconMoon");
  if (!toggle) return;

  const applyMode = (isDark) => {
    document.documentElement.classList.toggle("dark", isDark);
    sun?.classList.toggle("hidden", !isDark);
    moon?.classList.toggle("hidden", isDark);
  };

  const saved = localStorage.getItem("gz-theme");
  applyMode(saved === "dark");

  toggle.addEventListener("click", () => {
    const isDark = !document.documentElement.classList.contains("dark");
    applyMode(isDark);
    localStorage.setItem("gz-theme", isDark ? "dark" : "light");
  });
}

function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 400);
  });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".fade-in-up");
  if (!items.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

function initLazyImages() {
  const images = document.querySelectorAll("img.lazy-img");
  images.forEach((img) => {
    if (img.complete) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"));
    }
  });
}

function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

function highlightCurrentNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.getAttribute("href")?.includes(current)) {
      a.classList.add("text-gold", "font-semibold");
    }
  });
}

function initLayout() {
  injectLayout();
  initMobileMenu();
  initDarkMode();
  initStickyHeader();
  initBackToTop();
  setYear();
  highlightCurrentNav();
}

document.addEventListener("DOMContentLoaded", () => {
  initLayout();
  initScrollReveal();
  initLazyImages();
});
