/* Renders the full Menu & Price List page (menu.html).
   All prices are transcribed from the Melrose Bar & Lounge / Gazzania menu
   boards. Data is inlined directly so the page works offline and online. */

const WHATSAPP_NUMBER = "263779856907";

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const PRICE_LIST = [
  {
    category: "Grilled Chicken",
    note: "Peri-Peri | Lemon & Herbs | BBQ",
    items: [
      { name: "Drumsticks", price: "$8" },
      { name: "Wings", price: "$7" },
      { name: "¼ Chicken", price: "$7" },
      { name: "½ Chicken", price: "$12" },
      { name: "Full Chicken", price: "$18" }
    ]
  },
  {
    category: "Local & Comfort Meals",
    items: [
      { name: "Chicken Curry, served with rice", price: "$7" },
      { name: "BBQ Chicken Lollipops, served with chips & salad", price: "$8" },
      { name: "Chicken Nuggets, crumbed strips with garden salad", price: "$8" }
    ]
  },
  {
    category: "Burgers",
    note: "All burgers served with chips, onion rings & burger sauce",
    items: [
      { name: "Loaded Gazzania Cheeseburger", price: "$8" },
      { name: "Crumbed Chicken Burger", price: "$6" },
      { name: "Cajun Chicken Burger", price: "$6" },
      { name: "Double Cheeseburger", price: "$10" }
    ]
  },
  {
    category: "Platters",
    note: "All platters served with chips & salad",
    items: [
      { name: "Royal Platter — 3 drumsticks, 250g beef ribs, 3 meatballs & BBQ pork ribs", price: "$25" },
      { name: "Inkosazana (Queen's Platter) — 6 chicken nuggets, 250g pork ribs, 2 beef burgers & 500g sausage", price: "$30" },
      { name: "Cocktail Platter — 2 beef burgers, 5 samosas, 5 half-moons, 2 chicken wraps & 2 chicken kebabs", price: "$40" },
      { name: "Inkosi (King's Platter) — full chicken, full Zambezi bream, 500g sausage, 300g pork chops & 300g T-bone", price: "$60" }
    ]
  },
  {
    category: "Seafood & Traditional",
    items: [
      { name: "Pan-Fried Fish Fillet, mixed vegetables, potato fondant & lemon butter sauce", price: "$12" },
      { name: "Zambezi Bream (1kg), grilled and served with sadza & vegetables", price: "$15" }
    ]
  },
  {
    category: "Hot Plates & Sizzling",
    items: [
      { name: "Beef Sizzling", price: "$8" },
      { name: "Chicken Sizzling", price: "$8" }
    ]
  },
  {
    category: "Gazzania Specials",
    items: [
      { name: "Grilled Tomahawk Steak, onion rings, chips & salad", price: "$15" },
      { name: "Supreme Chicken, stuffed with pepper, garlic, onion & feta, rice & mixed vegetables", price: "$12" },
      { name: "Pepper Cheese Steak, peppers, cheese & peppercorn sauce", price: "$15" }
    ]
  },
  {
    category: "Light Meals & Wraps",
    items: [
      { name: "Tacos — beef or chicken, mixed greens & cream sauce, served with chips", price: "$6" },
      { name: "Chicken Wrap — chicken strips, feta, cucumber, garlic mayo, onion, lettuce & tomatoes", price: "$6" }
    ]
  },
  {
    category: "Salads",
    items: [
      { name: "Chicken Salad — pan-fried chicken strips, lettuce, cucumber, avocado, tomatoes & onions with garlic mayo", price: "$8" },
      { name: "Prawn Salad — pan-fried prawns, lettuce, cucumber, tomato & onion with cocktail sauce", price: "$15" }
    ]
  },
  {
    category: "Grill House Specials",
    items: [
      { name: "T-Bone Steak, chips, onion rings & salad", price: "$15" },
      { name: "Pork Chop, chips & salad", price: "$15" },
      { name: "BBQ Pork Ribs, chips & salad", price: "$15" },
      { name: "Flying Ribs — 500g pork ribs & 3 chicken wings, chips & salad", price: "$20" }
    ]
  },
  {
    category: "Sides",
    items: [
      { name: "Mixed Vegetables", price: "$2" },
      { name: "Mashed Potatoes", price: "$3" },
      { name: "Chicken Kebab", price: "$5" },
      { name: "Garden Salad", price: "$2" },
      { name: "Onion Rings", price: "$2" },
      { name: "Beef Kebab", price: "$5" },
      { name: "Fried Rice", price: "$3" },
      { name: "Sadza", price: "$1" },
      { name: "Chips", price: "$2" },
      { name: "Covo", price: "$1" },
      { name: "Rice", price: "$1" }
    ]
  },
  {
    category: "Traditional Staples",
    items: [
      { name: "Sadza (white)", price: "$2" },
      { name: "Sadza Zviyo", price: "$2" },
      { name: "Rice Redovi", price: "$2" }
    ]
  },
  {
    category: "Traditional Protein & Relishes",
    items: [
      { name: "Oxtail", price: "$8" },
      { name: "Beef Bones", price: "$5" },
      { name: "Chicken Makhaya", price: "$5" },
      { name: "Guru", price: "$5" },
      { name: "Beef Hot Pot", price: "$5" },
      { name: "Chicken Hot Pot", price: "$5" },
      { name: "Zondo", price: "$5" },
      { name: "Madora", price: "$5" },
      { name: "Goat", price: "$5" }
    ]
  },
  {
    category: "Traditional Vegetables (Muriwo)",
    items: [
      { name: "Mutsine", price: "$2" },
      { name: "Covo", price: "$2" },
      { name: "Dry Vegetables", price: "$2" }
    ]
  }
];

const COCKTAILS_MOCKTAILS = {
  cocktails: [
    { name: "Banana Orange Twist", price: "$7" },
    { name: "African Grape Sunset", price: "$7" },
    { name: "Watermelon Cosmo", price: "$7" },
    { name: "Tropical Piña Colada", price: "$7" },
    { name: "Ginger Orange", price: "$10" },
    { name: "Peppermint Orange", price: "$10" },
    { name: "Banana Sunset", price: "$10" },
    { name: "Vermouth Citrus", price: "$10" }
  ],
  mocktails: [
    { name: "Watermelon Mojito", price: "$5" },
    { name: "Coconut Paradise", price: "$5" },
    { name: "African Grape Cooler", price: "$5" },
    { name: "Ginger Lime Fizz", price: "$5" },
    { name: "Peppermint Lime Cooler", price: "$8" },
    { name: "Watermelon Fizz", price: "$8" },
    { name: "Tropical Mojito", price: "$8" },
    { name: "Bitters Lime Cooler", price: "$8" }
  ]
};

const CONFERENCE_PACKAGES = [
  {
    tier: "Bronze",
    price: "$20",
    perPerson: true,
    color: "bg-[#8B5A2B]",
    items: [
      { section: "Lunch", details: ["Salad/Vegetables: Garden Salad, Covo, Mixed Vegetables", "Main: Beef Stew, Grilled Chicken", "Starch: Rice, Sadza", "Dessert: Cake of the Day, Ice Cream"] }
    ]
  },
  {
    tier: "Silver",
    price: "$25",
    perPerson: true,
    color: "bg-gray-500",
    items: [
      { section: "Morning Tea", details: ["Coffee or Tea, Scones & Sandwiches"] },
      { section: "Lunch", details: ["Salad/Vegetables: Garden Salad, Covo, Mixed Vegetables", "Main: Beef Stew, Oven Roasted Chicken", "Starch: Rice, Sadza, Jollof Rice", "Dessert: Cake of the Day, Ice Cream"] },
      { section: "Afternoon Tea", details: ["Hot & Cold Beverages, Cookies"] }
    ]
  },
  {
    tier: "Gold",
    price: "$30",
    perPerson: true,
    color: "bg-gold-dark",
    items: [
      { section: "Morning Tea", details: ["Coffee or Tea, Scones & Sandwiches"] },
      { section: "Lunch", details: ["Salad/Vegetables: Garden Salad, Covo, Mixed Vegetables", "Main: Beef Stew, Grilled Pork, Oven Roasted Chicken", "Starch: Rice, Sadza, Spaghetti", "Sauce: Buffalo Sauce", "Dessert: Cake of the Day, Ice Cream"] },
      { section: "Afternoon Tea", details: ["Hot & Cold Beverages, Chicken Wrap, Cookies"] }
    ]
  },
  {
    tier: "Platinum",
    price: "$35",
    perPerson: true,
    color: "bg-forest-900",
    items: [
      { section: "Morning Tea", details: ["Coffee or Tea, Scones & Sandwiches"] },
      { section: "Lunch", details: ["Salad/Vegetables: Garden Salad, Covo, Mixed Vegetables, Beetroot Salad", "Main: Beef Stew, Grilled Chicken, Oven Roasted Chicken", "Starch: Rice, Sadza, Jollof Rice", "Sauce: Buffalo Sauce", "Dessert: Cake of the Day, Ice Cream"] },
      { section: "Afternoon Tea", details: ["Hot & Cold Beverages, Chicken Wrap, Samosas"] }
    ]
  }
];

function loadPriceList() {
  const wrap = document.getElementById("priceListWrap");
  if (!wrap) return;

  wrap.innerHTML = PRICE_LIST
    .map(
      (cat, i) => `
    <div class="card fade-in-up overflow-hidden" style="transition-delay:${(i % 4) * 60}ms">
      <div class="border-b border-forest/10 bg-beige-100/60 px-6 py-4">
        <h3 class="font-poppins text-lg font-semibold text-forest">${cat.category}</h3>
        ${cat.note ? `<p class="mt-0.5 text-xs text-gold-dark">${cat.note}</p>` : ""}
      </div>
      <ul class="divide-y divide-forest/10">
        ${cat.items
          .map(
            (item) => `
          <li class="flex items-start justify-between gap-4 px-6 py-3 text-sm">
            <span class="text-forest/85">${item.name}</span>
            <span class="shrink-0 font-semibold text-forest">${item.price}</span>
          </li>`
          )
          .join("")}
      </ul>
      <div class="px-6 py-4">
        <a href="${waLink(`Hi Gazzania, I'd like to order from ${cat.category}.`)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-gold-dark">
          <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
          Order from ${cat.category} on WhatsApp
        </a>
      </div>
    </div>`
    )
    .join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("is-visible"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadPriceList();
  loadCocktailsMocktails();
  loadConferencePackages();
});

function loadCocktailsMocktails() {
  const wrap = document.getElementById("cocktailsMocktailsWrap");
  if (!wrap) return;

  const renderColumn = (title, items) => `
    <div>
      <h3 class="font-poppins text-lg font-semibold text-beige-50">${title}</h3>
      <ul class="mt-4 divide-y divide-beige-50/10">
        ${items
          .map(
            (item) => `
          <li class="flex items-center justify-between gap-4 py-3">
            <span class="text-sm text-beige-100/85">${item.name}</span>
            <span class="flex items-center gap-3">
              <span class="text-sm font-semibold text-gold-light">${item.price}</span>
              <a href="${waLink(`Hi Gazzania, I'd like to order a ${item.name} (${item.price}).`)}" target="_blank" rel="noopener" aria-label="Order ${item.name} on WhatsApp" class="flex h-7 w-7 items-center justify-center rounded-full bg-beige-50/10 text-beige-50 transition hover:bg-gold hover:text-forest-900">
                <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
              </a>
            </span>
          </li>`
          )
          .join("")}
      </ul>
    </div>`;

  wrap.innerHTML = renderColumn("Cocktails", COCKTAILS_MOCKTAILS.cocktails) + renderColumn("Mocktails", COCKTAILS_MOCKTAILS.mocktails);
}

function loadConferencePackages() {
  const wrap = document.getElementById("conferencePackagesWrap");
  if (!wrap) return;

  wrap.innerHTML = CONFERENCE_PACKAGES
    .map(
      (pkg, i) => `
    <div class="card fade-in-up overflow-hidden" style="transition-delay:${i * 80}ms">
      <div class="${pkg.color} px-6 py-5 text-beige-50">
        <div class="flex items-center justify-between">
          <h3 class="font-poppins text-xl font-bold uppercase tracking-wide">${pkg.tier}</h3>
          <span class="rounded-full bg-beige-50/15 px-3 py-1 text-sm font-bold">${pkg.price}${pkg.perPerson ? " pp" : ""}</span>
        </div>
        <p class="mt-0.5 text-xs uppercase tracking-widest text-beige-100/80">Conference Package</p>
      </div>
      <div class="divide-y divide-forest/10">
        ${pkg.items
          .map(
            (section) => `
          <div class="px-6 py-4">
            <h4 class="text-xs font-semibold uppercase tracking-widest text-gold-dark">${section.section}</h4>
            <ul class="mt-2 space-y-1">
              ${section.details.map((d) => `<li class="text-sm text-forest/80">${d}</li>`).join("")}
            </ul>
          </div>`
          )
          .join("")}
      </div>
      <div class="px-6 py-4">
        <a href="${waLink(`Hi Gazzania, I'd like to book the ${pkg.tier} Conference Package (${pkg.price} pp) at Azaria Conference Centre.`)}" target="_blank" rel="noopener" class="btn-primary w-full !py-2.5 text-sm">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
          Enquire on WhatsApp
        </a>
      </div>
    </div>`
    )
    .join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("is-visible"));
  });
}
