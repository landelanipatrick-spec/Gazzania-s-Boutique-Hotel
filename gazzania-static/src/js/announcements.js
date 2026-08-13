/* ==========================================================================
   Gazzania Boutique Hotel — Announcements & Specials
   ==========================================================================
   HOW TO POST A NEW UPDATE:
   Add a new object to the top of the ANNOUNCEMENTS array below. Each one
   needs: title, date, blurb, image (path under images/), and optionally a
   "cta" link. That's it — no CMS, no login, just edit this file.

   HOW SHARING WORKS:
   - Facebook and X (Twitter) support direct "share this link" buttons, so
     tapping those opens a pre-filled share dialog on that platform.
   - Instagram and TikTok do NOT allow any website to post on your behalf —
     only their own apps can publish a post. So for those two, the button
     copies a ready-made caption to the clipboard; the guest then pastes it
     into a new Instagram/TikTok post along with a photo.
   - There is no way for any website (static or otherwise) to automatically
     publish to Instagram or TikTok without a registered developer app,
     business verification, and a real backend server. If that's something
     Gazzania wants later, it requires separate developer accounts with
     Meta and TikTok, which is a business/technical undertaking beyond
     what a website itself can do.
   ========================================================================== */

const ANNOUNCEMENTS = [
  {
    title: "Weekend Pool & Braai Special",
    date: "Every Saturday",
    blurb: "Bring the family for a poolside braai — grilled meats, sides and a cold drink included. Book your spot for this Saturday at Gazzania.",
    image: "images/braai-night-spread.jpg"
  },
  {
    title: "Conference Packages Now Open for Booking",
    date: "Azaria Conference Centre",
    blurb: "Bronze, Silver, Gold and Platinum packages available for your next meeting or seminar — full catering included. Message us for a quote.",
    image: "images/conference-azaria-signage.jpg"
  },
  {
    title: "Book Your Wedding Date",
    date: "2026 dates available",
    blurb: "Our halls and gardens are ready for your big day. From intimate ceremonies to full receptions, let's plan something beautiful together.",
    image: "images/wedding-pink-hall-aisle.jpg"
  }
];

function currentPageUrl() {
  return window.location.origin + window.location.pathname;
}

function shareLinks(announcement) {
  const url = currentPageUrl();
  const text = `${announcement.title} — ${announcement.blurb}`;
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`
  };
}

function captionText(announcement) {
  return `${announcement.title}\n\n${announcement.blurb}\n\n📍 Gazzania Boutique Hotel, Kwekwe\n📞 077 985 6907`;
}

async function copyCaption(button, announcement) {
  const text = captionText(announcement);
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    // Fallback for browsers without Clipboard API access
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
  const original = button.textContent;
  button.textContent = "Copied! Paste into Instagram/TikTok";
  setTimeout(() => {
    button.textContent = original;
  }, 2500);
}

function loadAnnouncements() {
  const grid = document.getElementById("announcementsGrid");
  if (!grid) return;

  grid.innerHTML = ANNOUNCEMENTS.map((a, i) => {
    const links = shareLinks(a);
    return `
    <article class="card fade-in-up overflow-hidden" style="transition-delay:${(i % 3) * 100}ms">
      <div class="h-52 w-full overflow-hidden">
        <img src="${a.image}" alt="${a.title}" loading="lazy" class="lazy-img h-full w-full object-cover" />
      </div>
      <div class="p-6">
        <p class="text-xs font-semibold uppercase tracking-widest text-gold-dark">${a.date}</p>
        <h3 class="mt-1 font-poppins text-lg font-semibold text-forest">${a.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-forest/70">${a.blurb}</p>

        <div class="mt-5 flex flex-wrap items-center gap-2">
          <a href="${links.facebook}" target="_blank" rel="noopener" aria-label="Share on Facebook" class="flex h-9 w-9 items-center justify-center rounded-full bg-forest/10 text-forest transition hover:bg-forest hover:text-beige-50">
            <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z"/></svg>
          </a>
          <a href="${links.twitter}" target="_blank" rel="noopener" aria-label="Share on X" class="flex h-9 w-9 items-center justify-center rounded-full bg-forest/10 text-forest transition hover:bg-forest hover:text-beige-50">
            <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z"/></svg>
          </a>
          <a href="${links.whatsapp}" target="_blank" rel="noopener" aria-label="Share on WhatsApp" class="flex h-9 w-9 items-center justify-center rounded-full bg-forest/10 text-forest transition hover:bg-forest hover:text-beige-50">
            <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
          </a>
          <button data-index="${i}" class="copy-caption-btn ml-auto rounded-full border border-forest/20 px-3 py-1.5 text-xs font-semibold text-forest transition hover:bg-forest hover:text-beige-50">
            Copy caption for IG/TikTok
          </button>
        </div>
      </div>
    </article>`;
  }).join("");

  grid.querySelectorAll(".copy-caption-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      copyCaption(btn, ANNOUNCEMENTS[idx]);
    });
  });

  requestAnimationFrame(() => {
    document.querySelectorAll("img.lazy-img").forEach((img) => {
      if (img.complete) img.classList.add("loaded");
      else img.addEventListener("load", () => img.classList.add("loaded"));
    });
    document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("is-visible"));
  });
}

function loadSocialFollowRow() {
  const row = document.getElementById("socialFollowRow");
  if (!row) return;

  // NOTE: These currently link to a Facebook/Instagram/TikTok search for
  // "Gazzania Boutique Hotel Kwekwe" as a safe placeholder. Replace each
  // href below with the real profile URL once you share it, so guests land
  // directly on the actual page instead of a search results screen.
  const platforms = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/search/top?q=Gazzania%20Boutique%20Hotel%20Kwekwe",
      path: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z"
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/explore/tags/gazzaniaboutiquehotel/",
      path: "M12 2.2c3.2 0 3.6 0 4.9.07 3.3.15 4.8 1.7 4.9 4.9.07 1.3.07 1.6.07 4.8s0 3.6-.07 4.9c-.1 3.2-1.6 4.8-4.9 4.9-1.3.07-1.6.07-4.9.07s-3.6 0-4.9-.07c-3.3-.15-4.8-1.7-4.9-4.9C2.14 15.6 2.14 15.3 2.14 12s0-3.6.07-4.9c.1-3.2 1.6-4.8 4.9-4.9C8.4 2.2 8.7 2.2 12 2.2Zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2Zm0 10.9a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6Zm6.9-11.1a1.5 1.5 0 1 1-3.1 0 1.5 1.5 0 0 1 3.1 0Z"
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/search?q=Gazzania%20Boutique%20Hotel%20Kwekwe",
      path: "M16.6 5.8a4.8 4.8 0 0 1-3.3-1.3v9.4a5.6 5.6 0 1 1-4.8-5.5v2.4a3.2 3.2 0 1 0 2.3 3.1V2h2.5a4.8 4.8 0 0 0 3.3 3.8v2.4a7.3 7.3 0 0 1-3.3-1V5.8Z"
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/search/results/companies/?keywords=Gazzania%20Boutique%20Hotel",
      path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z"
    }
  ];

  row.innerHTML = platforms
    .map(
      (p) => `
    <a href="${p.href}" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-full border border-beige-50/30 px-5 py-2.5 text-sm font-medium text-beige-50 transition hover:bg-beige-50 hover:text-forest">
      <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="${p.path}"/></svg>
      ${p.name}
    </a>`
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  loadAnnouncements();
  loadSocialFollowRow();
});
