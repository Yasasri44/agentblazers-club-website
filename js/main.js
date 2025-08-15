// main.js

// Load events from JSON file
document.addEventListener("DOMContentLoaded", () => {
  const eventsContainer = document.getElementById("events-container");

  if (eventsContainer) {
    fetch("data/events.json")
      .then(res => res.json())
      .then(events => {
        events.forEach(event => {
          const card = document.createElement("div");
          card.className = "event-card";
          card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
          `;
          eventsContainer.appendChild(card);
        });
      })
      .catch(err => {
        eventsContainer.innerHTML = `<p>Error loading events. Please try again later.</p>`;
        console.error("Event loading error:", err);
      });
  }
});

// Toggle nav menu on mobile
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}
// Validate Contact Form
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before submitting.");
    return false;
  }

  alert("Thank you for your message! We'll get back to you soon.");
  return true;
}
