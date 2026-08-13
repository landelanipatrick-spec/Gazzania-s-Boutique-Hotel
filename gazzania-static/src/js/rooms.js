/* Renders the room cards on rooms.html.
   Data is inlined directly (instead of fetched from JSON) so the page works
   correctly even when opened directly from disk (double-click) as well as
   when hosted online — browsers block fetch() on the file:// protocol. */

const ROOMS = [
  {
    id: "standard",
    name: "Standard Room",
    price: 40,
    per: "night",
    image: "images/room-standard.jpg",
    description: "A comfortable, well-appointed room ideal for solo travellers and short business stays, with all the everyday essentials for a restful night in Kwekwe.",
    amenities: ["Free WiFi", "Smart TV", "Air Conditioning", "Hot Shower", "Breakfast Included", "Free Parking"]
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: 50,
    per: "night",
    image: "images/room-deluxe.jpg",
    description: "Extra space and a touch more indulgence, the Deluxe Room offers upgraded furnishings and garden views, perfect for couples and longer stays.",
    amenities: ["Free WiFi", "Smart TV", "Air Conditioning", "Hot Shower", "Breakfast Included", "Free Parking", "DSTV", "Garden View"]
  },
  {
    id: "executive",
    name: "Executive Room",
    price: 60,
    per: "night",
    image: "images/room-executive.jpg",
    description: "Our most spacious accommodation, designed for discerning guests and business travellers who expect premium comfort and a dedicated work area.",
    amenities: ["Free WiFi", "Smart TV", "Air Conditioning", "Hot Shower", "Breakfast Included", "Free Parking", "DSTV", "Work Desk", "Room Service"]
  }
];

function loadRooms() {
  const grid = document.getElementById("roomsGrid");
  if (!grid) return;

  grid.innerHTML = ROOMS
    .map(
      (room, i) => `
    <article class="card fade-in-up overflow-hidden" style="transition-delay:${i * 100}ms">
      <div class="relative h-56 overflow-hidden">
        <img src="${room.image}" alt="${room.name}" loading="lazy" class="lazy-img h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
        <span class="absolute left-4 top-4 rounded-full bg-forest/90 px-4 py-1.5 text-sm font-semibold text-gold shadow-soft">
          $${room.price} <span class="font-normal text-beige-100">/ ${room.per}</span>
        </span>
      </div>
      <div class="p-6">
        <h3 class="font-poppins text-xl font-semibold text-forest">${room.name}</h3>
        <p class="mt-2 text-sm leading-relaxed text-forest/70">${room.description}</p>
        <ul class="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-forest/80">
          ${room.amenities
            .map(
              (a) => `<li class="flex items-center gap-1.5"><svg class="h-3.5 w-3.5 shrink-0 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>${a}</li>`
            )
            .join("")}
        </ul>
        <a href="contact.html?room=${room.id}" class="btn-primary mt-6 w-full">Book ${room.name}</a>
        <a href="https://wa.me/263779856907?text=${encodeURIComponent(`Hi Gazzania, I'd like to book the ${room.name} ($${room.price}/night). Please share availability.`)}" target="_blank" rel="noopener" class="btn-outline !border-forest !text-forest mt-3 w-full hover:!bg-forest hover:!text-beige-50">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
          Book via WhatsApp
        </a>
      </div>
    </article>`
    )
    .join("");

  document.querySelectorAll("img.lazy-img").forEach((img) => {
    if (img.complete) img.classList.add("loaded");
    else img.addEventListener("load", () => img.classList.add("loaded"));
  });
  requestAnimationFrame(() => {
    document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("is-visible"));
  });
}

document.addEventListener("DOMContentLoaded", loadRooms);
