/* Renders the masonry gallery, category filters, and lightbox on gallery.html.
   Data is inlined directly so the page works when opened from disk as well
   as when hosted online. */

const GALLERY_ITEMS = [
  { id: 1,  src: "images/exterior1-pool.jpg",       alt: "Melrose Bar & Lounge and pool deck",       category: "Exterior" },
  { id: 2,  src: "images/room-executive.jpg",        alt: "Executive Room with lounge chair and pool view", category: "Rooms" },
  { id: 3,  src: "images/room-deluxe.jpg",           alt: "Deluxe Room with navy velvet headboard",   category: "Rooms" },
  { id: 30, src: "images/room-standard.jpg",         alt: "Standard Room with terracotta throw",      category: "Rooms" },
  { id: 31, src: "images/room1.jpg",                 alt: "Guest room with fresh linen",              category: "Rooms" },
  { id: 32, src: "images/room-navy-suite.jpg",       alt: "Boutique suite with navy velvet headboard", category: "Rooms" },
  { id: 4,  src: "images/dining-fish.jpg",           alt: "Grilled Zambezi bream with rice",          category: "Restaurant" },
  { id: 5,  src: "images/dining-ribs1.jpg",          alt: "BBQ pork ribs with chips and slaw",        category: "Restaurant" },
  { id: 6,  src: "images/dining-ribs3.jpg",          alt: "Sizzling ribs served table-side",          category: "Restaurant" },
  { id: 7,  src: "images/dining-guests.jpg",         alt: "Guests enjoying dinner together",          category: "Restaurant" },
  { id: 8,  src: "images/traditional2.jpg",          alt: "Traditional Zimbabwean cuisine board",     category: "Restaurant" },
  { id: 9,  src: "images/food-chicken-wings-fries.jpg", alt: "BBQ chicken wings with fries",          category: "Restaurant" },
  { id: 10, src: "images/food-chicken-fries-salad.jpg", alt: "Grilled chicken plate with fries and salad", category: "Restaurant" },
  { id: 11, src: "images/food-coleslaw-salad.jpg",   alt: "Garden coleslaw salad",                    category: "Restaurant" },
  { id: 12, src: "images/cocktail-blue-lagoon.jpg",  alt: "Blue Lagoon cocktail",                     category: "Bar" },
  { id: 13, src: "images/cocktail-trio-dim.jpg",     alt: "Trio of cocktails at the bar",             category: "Bar" },
  { id: 14, src: "images/cocktail-trio-bright.jpg",  alt: "Sundowner cocktails on the counter",       category: "Bar" },
  { id: 15, src: "images/cocktail-sunset-handheld.jpg", alt: "Kwekwe Sunset Punch cocktail",          category: "Bar" },
  { id: 16, src: "images/cocktail-duo-garden.jpg",   alt: "Garden Spritz cocktails outdoors",         category: "Bar" },
  { id: 17, src: "images/pool-guest-poolside.jpg",   alt: "Guest relaxing poolside",                  category: "Pool" },
  { id: 18, src: "images/pool-kids-swimming.jpg",    alt: "Kids swimming in the pool",                category: "Pool" },
  { id: 19, src: "images/braai-night-spread.jpg",    alt: "Braai and grill night spread",             category: "Braai & Picnics" },
  { id: 20, src: "images/picnic-date-blanket1.jpg",  alt: "Romantic garden picnic setup",             category: "Braai & Picnics" },
  { id: 21, src: "images/picnic-date-blanket2.jpg",  alt: "Garden picnic blanket and cushions",       category: "Braai & Picnics" },
  { id: 22, src: "images/wedding1.jpg",               alt: "Elegant pink wedding reception hall",      category: "Weddings" },
  { id: 23, src: "images/wedding2.jpg",               alt: "Wedding table setting with roses",         category: "Weddings" },
  { id: 24, src: "images/wedding3-rustic.jpg",        alt: "Rustic wedding banquet hall",              category: "Weddings" },
  { id: 25, src: "images/wedding4-stage.jpg",         alt: "Bridal table and floral backdrop",         category: "Weddings" },
  { id: 26, src: "images/wedding5-rustic2.jpg",       alt: "Long-table rustic wedding setup",          category: "Weddings" },
  { id: 27, src: "images/wedding6-white-gold.jpg",    alt: "White and gold wedding hall",              category: "Weddings" },
  { id: 28, src: "images/wedding7-pink.jpg",          alt: "Reception hall with red carpet aisle",     category: "Weddings" },
  { id: 29, src: "images/conference1-lit.jpg",        alt: "Events hall set up for a celebration",     category: "Conference" },
  { id: 33, src: "images/conference-room1.jpg",       alt: "Conference room set up classroom-style",   category: "Conference" },
  { id: 34, src: "images/conference-room2.jpg",       alt: "Conference room with natural light",       category: "Conference" },
  { id: 35, src: "images/catering-chicken-stew.jpg",  alt: "Catering chicken stew being served",       category: "Catering" },
  { id: 36, src: "images/catering-yellow-rice.jpg",   alt: "Catering turmeric peas rice",              category: "Catering" },
  { id: 37, src: "images/catering-greens.jpg",        alt: "Catering sautéed greens",                  category: "Catering" },
  { id: 38, src: "images/catering-butternut.jpg",     alt: "Catering roasted butternut",               category: "Catering" },
  { id: 39, src: "images/catering-sadza.jpg",         alt: "Catering sadza and bread",                 category: "Catering" },
  { id: 40, src: "images/catering-beef-stirfry2.jpg", alt: "Catering beef and vegetable stir-fry",     category: "Catering" },
  { id: 41, src: "images/cocktail-red-tropical.jpg",  alt: "Kwekwe Sunset Punch cocktail at the bar",  category: "Bar" },
  { id: 42, src: "images/cocktail-poolside-duo.jpg",  alt: "Two cocktails on the pool deck",           category: "Bar" },
  { id: 43, src: "images/cocktail-amber-blue-umbrella.jpg", alt: "Amber cocktail with blue umbrella",  category: "Bar" },
  { id: 44, src: "images/kids-meal-plate.jpg",        alt: "Kids' crumbed chicken strips and fries",   category: "Restaurant" },
  { id: 45, src: "images/dining-ribs-new.jpg",        alt: "BBQ pork ribs platter",                    category: "Restaurant" },
  { id: 46, src: "images/burger-jackdaniels-portrait.jpg", alt: "Loaded burger and fries with whiskey", category: "Restaurant" },
  { id: 47, src: "images/lounge-interior-chandelier.jpg", alt: "Lounge interior with chandelier",       category: "Bar" },
  { id: 48, src: "images/celebration-hall-navy-gold.jpg", alt: "Roora and family celebration hall setup", category: "Roora & Celebrations" },
  { id: 49, src: "images/exterior-building-fence.jpg",    alt: "Guest suites behind decorative garden fencing", category: "Exterior" },
  { id: 50, src: "images/pool-kids-swimming2.jpg",        alt: "Children swimming in the pool",         category: "Pool" },
  { id: 51, src: "images/conference-outdoor-catering.jpg", alt: "Outdoor catering service for a conference", category: "Conference" },
  { id: 52, src: "images/wedding-pink-hall-aisle.jpg",    alt: "Pink wedding hall with red carpet aisle", category: "Weddings" },
  { id: 53, src: "images/exterior-grounds-aerial.jpg",    alt: "Aerial view of the gardens and Melrose Bar & Lounge", category: "Exterior" },
  { id: 54, src: "images/exterior-building-palm.jpg",     alt: "Guest suites with palm trees",          category: "Exterior" },
  { id: 55, src: "images/pool-sunset-dining.jpg",         alt: "Guests dining poolside at sunset",       category: "Pool" },
  { id: 56, src: "images/exterior-garden-fountain.jpg",   alt: "Garden fountain and grounds",            category: "Exterior" },
  { id: 57, src: "images/pool-aerial-guests1.jpg",        alt: "Aerial view of guests relaxing poolside", category: "Pool" },
  { id: 58, src: "images/pool-aerial-guests2.jpg",        alt: "Guests seated under umbrellas by the pool", category: "Pool" },
  { id: 59, src: "images/conference-azaria-signage.jpg",  alt: "Azaria Conference Centre entrance",      category: "Conference" },
  { id: 60, src: "images/interior-reception-entrance.jpg", alt: "Gazzania reception entrance",           category: "Exterior" },
  { id: 61, src: "images/pool-aerial-guests3.jpg",        alt: "Guests enjoying the pool and gardens",   category: "Pool" },
  { id: 62, src: "images/pool-benches-garden.jpg",        alt: "Poolside benches and garden seating",    category: "Pool" },
  { id: 63, src: "images/conference-packages-poster.jpg", alt: "Azaria Conference Centre package pricing", category: "Conference" },
  { id: 64, src: "images/food-breakfast-platter.jpg",     alt: "Full Gazzania breakfast platter",          category: "Restaurant" },
  { id: 65, src: "images/cocktail-menu-poster.jpg",       alt: "Cocktails and mocktails menu with pricing", category: "Bar" }
];

function loadGallery() {
  const grid = document.getElementById("galleryGrid");
  const filterBar = document.getElementById("galleryFilters");
  if (!grid) return;

  const categories = ["All", ...new Set(GALLERY_ITEMS.map((i) => i.category))];
  if (filterBar) {
    filterBar.innerHTML = categories
      .map(
        (cat, i) => `
      <button data-filter="${cat}" class="filter-btn rounded-full border border-forest/20 px-5 py-2 text-sm font-medium transition ${
        i === 0 ? "bg-forest text-beige-50" : "text-forest hover:bg-forest/10"
      }">${cat}</button>`
      )
      .join("");
  }

  renderGallery("All");
  initFilters();
}

function renderGallery(filter) {
  const grid = document.getElementById("galleryGrid");
  const items = filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  grid.innerHTML = items
    .map(
      (item, i) => `
    <button data-index="${GALLERY_ITEMS.indexOf(item)}" class="gallery-item group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl shadow-soft fade-in-up" style="transition-delay:${(i % 6) * 80}ms">
      <img src="${item.src}" alt="${item.alt}" loading="lazy" class="lazy-img w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/80 to-transparent p-4 text-left text-sm text-beige-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        ${item.category}
      </span>
    </button>`
    )
    .join("");

  document.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index)));
  });

  requestAnimationFrame(() => {
    document.querySelectorAll("img.lazy-img").forEach((img) => {
      if (img.complete) img.classList.add("loaded");
      else img.addEventListener("load", () => img.classList.add("loaded"));
    });
    document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("is-visible"));
  });
}

function initFilters() {
  const bar = document.getElementById("galleryFilters");
  if (!bar) return;
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("bg-forest", "text-beige-50"));
    bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.add("text-forest"));
    btn.classList.add("bg-forest", "text-beige-50");
    renderGallery(btn.dataset.filter);
  });
}

/* ---------- Lightbox ---------- */
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  const lightbox = document.getElementById("lightbox");
  updateLightboxImage();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
  document.body.style.overflow = "";
}

function updateLightboxImage() {
  const item = GALLERY_ITEMS[currentIndex];
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  img.src = item.src;
  img.alt = item.alt;
  caption.textContent = `${item.alt} — ${item.category}`;
}

function initLightboxControls() {
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.getElementById("lightboxPrev")?.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightboxImage();
  });
  document.getElementById("lightboxNext")?.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % GALLERY_ITEMS.length;
    updateLightboxImage();
  });
  document.addEventListener("keydown", (e) => {
    if (document.getElementById("lightbox")?.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") document.getElementById("lightboxPrev")?.click();
    if (e.key === "ArrowRight") document.getElementById("lightboxNext")?.click();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadGallery();
  initLightboxControls();
});
