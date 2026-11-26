// rooms.js
//
// Renders the list of rooms on index.html.
// This file is DONE FOR YOU as a worked example - study how it
// builds HTML from data and reads DOM elements before you write
// booking.js and my-bookings.js yourself.

async function renderRooms() {
  const container = document.getElementById("room-list");
  const rooms = await getRooms();

  if (!rooms || rooms.length === 0) {
    container.innerHTML = "<p>No rooms available.</p>";
    return;
  }

  // Search: matching rooms move to the top and get highlighted
  const query = (new URLSearchParams(window.location.search).get("q") || "").trim();
  const search = query.toLowerCase();
  document.querySelector(".search input").value = query;

  const isMatch = (room) =>
    search !== "" &&
    [room.name, room.capacity, ...room.equipment]
      .join(" ")
      .toLowerCase()
      .includes(search);

  const matches = rooms.filter(isMatch);
  const others = rooms.filter((room) => !isMatch(room));

  container.innerHTML = [...matches, ...others].map(roomToCardHtml).join("");

  if (query) {
    const cards = container.querySelectorAll(".room-card");
    matches.forEach((room, i) => cards[i].classList.add("match"));

    if (matches.length === 0) {
      container.insertAdjacentHTML("afterbegin", '<p class="search-note">No rooms match your search.</p>');
    }

    container.scrollIntoView();
  }
}

function roomToCardHtml(room) {
  const equipmentList = room.equipment
    .map((item) => `<li>${item}</li>`)
    .join("");

  const foodBadge = room.foodAllowed
    ? `<span class="badge food-yes">Food Allowed</span>`
    : `<span class="badge food-no">No Food</span>`;

  return `
    <div class="room-card">
      <h3>${room.name}</h3>
      <p><strong>Capacity:</strong> ${room.capacity} people</p>
      <p><strong>Equipment:</strong></p>
      <ul>${equipmentList}</ul>
      ${foodBadge}
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", renderRooms);
