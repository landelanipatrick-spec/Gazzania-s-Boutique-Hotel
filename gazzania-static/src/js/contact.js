/* Handles testimonials rendering (used on index.html) and the contact form
   on contact.html. Reviews data is inlined so it renders even when the page
   is opened directly from disk. */

const REVIEWS = [
  { name: "Tendai M.", rating: 5, text: "Very clean rooms and excellent hospitality. The staff made our stay feel special from check-in to check-out." },
  { name: "Rufaro C.", rating: 5, text: "Friendly staff and a peaceful environment. The gardens are beautifully kept and perfect for unwinding." },
  { name: "Simba K.", rating: 5, text: "Highly recommended for business travellers. Fast WiFi, quiet rooms and a great breakfast spread." },
  { name: "Priscilla J.", rating: 5, text: "We hosted our wedding reception here and the team went above and beyond to make the venue beautiful." },
  { name: "Farai N.", rating: 4, text: "Great food at the restaurant, especially the grilled bream. Will definitely be back with the family." }
];

function loadTestimonials() {
  const wrap = document.getElementById("testimonialsGrid");
  if (!wrap) return;

  wrap.innerHTML = REVIEWS
    .map(
      (r, i) => `
    <figure class="card fade-in-up p-6" style="transition-delay:${(i % 3) * 100}ms">
      <div class="text-gold">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
      <blockquote class="mt-3 text-sm italic leading-relaxed text-forest/80">"${r.text}"</blockquote>
      <figcaption class="mt-4 text-sm font-semibold text-forest">— ${r.name}</figcaption>
    </figure>`
    )
    .join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("is-visible"));
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const room = params.get("room");
  if (room) {
    const messageField = document.getElementById("message");
    const roomNames = { standard: "Standard Room", deluxe: "Deluxe Room", executive: "Executive Room" };
    if (messageField) {
      messageField.value = `Hi, I would like to book the ${roomNames[room] || room}. Please share availability and rates.`;
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email and message.";
      status.className = "mt-4 text-sm font-medium text-red-600";
      return;
    }

    // NOTE: Front-end only MVP. Wire this up to the optional Express backend
    // (see /server.js in the dev project) or a service like Formspree to send
    // real emails. For now we simulate a successful submission.
    console.log("Contact form submission:", { name, email, phone, message });

    status.textContent = "Thank you! Your message has been received — we will get back to you shortly.";
    status.className = "mt-4 text-sm font-medium text-forest-700";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadTestimonials();
  initContactForm();
});
