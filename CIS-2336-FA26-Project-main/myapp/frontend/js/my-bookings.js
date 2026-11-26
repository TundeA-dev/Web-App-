// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const [bookings, rooms] = await Promise.all([getBookings(), getRooms()]);

  if (bookings.length === 0) {
    container.innerHTML = "<p>You have no bookings yet.</p>";
    return;
  }

  container.innerHTML = bookings
    .map((b) => {
      const room = rooms.find((r) => r.id === b.roomId);
      return `
        <div class="booking-item">
          <div>
            <strong>${escapeHtml(room ? room.name : b.roomId)}</strong>
            <p>${escapeHtml(b.clubName)}</p>
            <p>${escapeHtml(b.date)}, ${escapeHtml(b.startTime)} - ${escapeHtml(b.endTime)}</p>
            <p>${escapeHtml(b.purpose)}</p>
          </div>
          <button data-id="${escapeHtml(b.id)}">Cancel</button>
        </div>`;
    })
    .join("");

  container.querySelectorAll("button[data-id]").forEach((button) => {
    button.addEventListener("click", () => handleCancelClick(button.dataset.id));
  });
}

// Keeps typed text from being read as HTML
function escapeHtml(text = "") {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML.replace(/"/g, "&quot;");
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);
