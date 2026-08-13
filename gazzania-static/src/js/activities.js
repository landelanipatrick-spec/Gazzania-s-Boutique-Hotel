/* Renders the "Experience Gazzania" page: activity categories, a sample
   menu (Dining & Cuisine / Kitchen department) and signature cocktails
   (Bar & Cocktail Lounge). Data is inlined directly so the page works both
   offline (file://) and online. Every image is used exactly once across
   this whole page — nothing is repeated. */

const WHATSAPP_NUMBER = "263779856907";

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const ACTIVITY_CATEGORIES = [
  {
    title: "Swimming Pool & Relaxation Lounge",
    text: "Our outdoor pool area is the heart of a lazy afternoon — loungers for sunbathing, cool water for swimming, and a peaceful garden setting for relaxing with family or friends.",
    images: ["images/pool-sunset-dining.jpg", "images/pool-aerial-guests1.jpg", "images/pool-kids-swimming2.jpg"]
  },
  {
    title: "Dining & Cuisine",
    text: "Our on-site restaurant and kitchen department serve everyday comfort food, proud Zimbabwean classics and international favourites, prepared fresh daily. See our full menu below.",
    images: ["images/food-chicken-wings-fries.jpg", "images/kids-meal-plate.jpg", "images/burger-jackdaniels-landscape.jpg"]
  },
  {
    title: "Bar & Cocktail Lounge",
    text: "Unwind with a hand-mixed cocktail, a cold beer or a glass of wine at our bar — a relaxed spot for sundowners, celebrations or catching up with friends. See our signature cocktails below.",
    images: ["images/cocktail-red-tropical.jpg", "images/cocktail-poolside-duo.jpg", "images/cocktail-amber-blue-umbrella.jpg"]
  },
  {
    title: "Weddings & Private Celebrations",
    text: "Our halls and gardens are dressed to the occasion for weddings, birthdays and private parties — from rustic long-table settings to elegant ballroom décor.",
    images: ["images/wedding-pink-hall-aisle.jpg", "images/wedding6-white-gold.jpg", "images/wedding5-rustic2.jpg"]
  },
  {
    title: "Roora & Traditional Ceremonies",
    text: "We proudly host roora and other traditional family ceremonies, with halls set up to reflect the significance of the occasion and catering that honours the day.",
    images: ["images/celebration-hall-navy-gold.jpg"]
  },
  {
    title: "Business Conferences",
    text: "The Azaria Conference Centre at Gazzania offers a dedicated venue for meetings, seminars and corporate events, with classroom-style seating and full catering support.",
    images: ["images/conference-azaria-signage.jpg", "images/conference-room1.jpg", "images/conference-outdoor-catering.jpg"]
  },
  {
    title: "Catering Services",
    text: "Our catering team brings the Gazzania kitchen to your event — buffet-style spreads of grilled meats, rice, vegetables and traditional sides, freshly prepared and served on site.",
    images: ["images/catering-chicken-stew.jpg", "images/catering-beef-stirfry1.jpg", "images/catering-yellow-rice.jpg"]
  },
  {
    title: "Braai & Outdoor Grill Nights",
    text: "Gather round for a classic braai under the stars — grilled meats, sides and drinks served fireside for birthdays, reunions and weekend get-togethers.",
    images: ["images/braai-night-spread.jpg", "images/dining-ribs-new.jpg"]
  },
  {
    title: "Picnics & Romantic Dates",
    text: "Book a private garden picnic setup — soft blankets, cushions and a candlelit table beneath the trees, perfect for anniversaries, proposals or a quiet date.",
    images: ["images/picnic-date-blanket1.jpg", "images/picnic-date-blanket2.jpg"]
  },
  {
    title: "Boutique Accommodation",
    text: "Luxury guest suites with attentive room service and peaceful outdoor garden seating — a comfortable retreat after a full day of activities.",
    images: ["images/room-executive.jpg", "images/room-deluxe.jpg", "images/room-standard.jpg"]
  },
  {
    title: "Photoshoot & Scenic Grounds",
    text: "Our gardens, pool deck and event spaces double as a beautiful backdrop for portraits, family shoots and social media content — just ask our team for access.",
    images: ["images/wedding4-stage.jpg", "images/lounge-interior-chandelier.jpg"]
  }
];

const MENU_ITEMS = [
  { name: "Full Gazzania Breakfast Platter", image: "images/food-breakfast-platter.jpg", tag: "Breakfast", price: "Ask for price" },
  { name: "BBQ Chicken Wings & Chips", image: "images/food-chicken-wings-fries.jpg", tag: "Grill House", price: "$7" },
  { name: "Kids' Crumbed Chicken Strips & Fries", image: "images/kids-meal-plate.jpg", tag: "Light Meals", price: "$8" },
  { name: "Loaded Burger with Sweet Potato Fries", image: "images/burger-jackdaniels-landscape.jpg", tag: "Burgers", price: "$8" },
  { name: "BBQ Pork Ribs Platter", image: "images/dining-ribs-new.jpg", tag: "Grill House", price: "$15" },
  { name: "Grilled Zambezi Bream with Rice", image: "images/dining-fish.jpg", tag: "Seafood & Traditional", price: "$15" },
  { name: "Traditional Sadza & Relish Platter", image: "images/traditional1.jpg", tag: "Local & Traditional", price: "$2+" }
];

const COCKTAIL_ITEMS = [
  { name: "Kwekwe Sunset Punch", image: "images/cocktail-red-tropical.jpg", tag: "Signature" },
  { name: "Pool Deck Duo — Tequila Sunrise & Piña Colada", image: "images/cocktail-poolside-duo.jpg", tag: "House Special" },
  { name: "Amber Umbrella Cooler", image: "images/cocktail-amber-blue-umbrella.jpg", tag: "Refreshing" },
  { name: "Blue Lagoon", image: "images/cocktail-blue-lagoon.jpg", tag: "Signature" },
  { name: "Garden Spritz", image: "images/cocktail-duo-garden.jpg", tag: "Refreshing" },
  { name: "Melrose Classic", image: "images/cocktail-trio-dim.jpg", tag: "House Special" }
];

const CATERING_ITEMS = [
  { name: "Chakalaka Chicken Stew", image: "images/catering-chicken-stew.jpg", tag: "Buffet Mains" },
  { name: "Beef & Vegetable Stir-Fry", image: "images/catering-beef-stirfry1.jpg", tag: "Buffet Mains" },
  { name: "Turmeric Peas Rice", image: "images/catering-yellow-rice.jpg", tag: "Buffet Sides" },
  { name: "Roasted Butternut", image: "images/catering-butternut.jpg", tag: "Buffet Sides" },
  { name: "Sautéed Greens (Muriwo)", image: "images/catering-greens.jpg", tag: "Buffet Sides" },
  { name: "Sadza & Fresh Bread", image: "images/catering-sadza.jpg", tag: "Buffet Staples" }
];

function loadActivities() {
  const grid = document.getElementById("activitiesGrid");
  if (!grid) return;

  grid.innerHTML = ACTIVITY_CATEGORIES
    .map((cat, i) => {
      const heroImg = cat.images[0];
      const thumbs = cat.images.slice(1, 3);

      return `
      <article class="card fade-in-up flex flex-col overflow-hidden" style="transition-delay:${(i % 3) * 100}ms">
        <div class="h-48 w-full overflow-hidden">
          <img src="${heroImg}" alt="${cat.title}" loading="lazy" class="lazy-img h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
        </div>
        ${
          thumbs.length === 2
            ? `<div class="grid grid-cols-2 gap-0.5">
                <div class="h-20 overflow-hidden"><img src="${thumbs[0]}" alt="${cat.title}" loading="lazy" class="lazy-img h-full w-full object-cover" /></div>
                <div class="h-20 overflow-hidden"><img src="${thumbs[1]}" alt="${cat.title}" loading="lazy" class="lazy-img h-full w-full object-cover" /></div>
              </div>`
            : thumbs.length === 1
            ? `<div class="h-20 w-full overflow-hidden"><img src="${thumbs[0]}" alt="${cat.title}" loading="lazy" class="lazy-img h-full w-full object-cover" /></div>`
            : ""
        }
        <div class="flex flex-1 flex-col p-6">
          <h3 class="font-poppins text-lg font-semibold text-forest">${cat.title}</h3>
          <p class="mt-2 flex-1 text-sm leading-relaxed text-forest/70">${cat.text}</p>
        </div>
      </article>`;
    })
    .join("");
}

function loadMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  grid.innerHTML = MENU_ITEMS
    .map(
      (item, i) => `
    <article class="card fade-in-up overflow-hidden" style="transition-delay:${(i % 3) * 80}ms">
      <div class="aspect-[4/3] w-full overflow-hidden">
        <img src="${item.image}" alt="${item.name}" loading="lazy" class="lazy-img h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
      </div>
      <div class="p-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">${item.tag}</span>
            <h4 class="mt-1 font-poppins text-base font-semibold text-forest">${item.name}</h4>
          </div>
          <span class="shrink-0 font-poppins text-sm font-bold text-forest">${item.price}</span>
        </div>
        <a href="${waLink(`Hi Gazzania, I'd like to order: ${item.name}`)}" target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-gold-dark">
          <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
          Order via WhatsApp
        </a>
      </div>
    </article>`
    )
    .join("");
}

function loadCocktails() {
  const grid = document.getElementById("cocktailsGrid");
  if (!grid) return;

  grid.innerHTML = COCKTAIL_ITEMS
    .map(
      (item, i) => `
    <article class="card fade-in-up overflow-hidden" style="transition-delay:${(i % 3) * 80}ms">
      <div class="aspect-[4/3] w-full overflow-hidden">
        <img src="${item.image}" alt="${item.name}" loading="lazy" class="lazy-img h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
      </div>
      <div class="p-4">
        <span class="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">${item.tag}</span>
        <h4 class="mt-1 font-poppins text-base font-semibold text-forest">${item.name}</h4>
        <a href="${waLink(`Hi Gazzania, I'd like to order: ${item.name}`)}" target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-gold-dark">
          <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
          Order via WhatsApp
        </a>
      </div>
    </article>`
    )
    .join("");
}

function loadCatering() {
  const grid = document.getElementById("cateringGrid");
  if (!grid) return;

  grid.innerHTML = CATERING_ITEMS
    .map(
      (item, i) => `
    <article class="card fade-in-up overflow-hidden" style="transition-delay:${(i % 3) * 80}ms">
      <div class="aspect-[4/3] w-full overflow-hidden">
        <img src="${item.image}" alt="${item.name}" loading="lazy" class="lazy-img h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
      </div>
      <div class="p-4">
        <span class="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">${item.tag}</span>
        <h4 class="mt-1 font-poppins text-base font-semibold text-forest">${item.name}</h4>
      </div>
    </article>`
    )
    .join("");
}

function finalizeVisuals() {
  requestAnimationFrame(() => {
    document.querySelectorAll("img.lazy-img").forEach((img) => {
      if (img.complete) img.classList.add("loaded");
      else img.addEventListener("load", () => img.classList.add("loaded"));
    });
    document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("is-visible"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadActivities();
  loadMenu();
  loadCocktails();
  loadCatering();
  finalizeVisuals();
});
