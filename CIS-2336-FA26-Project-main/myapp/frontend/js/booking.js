// booking.js
//
// Handles the "Book a Room" form on booking.html.
// Use rooms.js as your reference for how to fetch data and build
// HTML with template strings.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  const rooms = await getRooms();

  rooms.forEach((room) => {
    select.add(new Option(room.name, room.id));
  });
}

async function handleBookingSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const statusEl = document.getElementById("form-status");
  const bookingData = Object.fromEntries(new FormData(form));

  try {
    await createBooking(bookingData);
    statusEl.textContent = "Booking saved!";
    statusEl.className = "status-message success";
    form.reset();
  } catch (error) {
    statusEl.textContent = "Could not save booking: " + error.message;
    statusEl.className = "status-message error";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});
