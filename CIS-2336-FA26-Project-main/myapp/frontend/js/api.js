

// ---------- Rooms ----------

async function getRooms() {
  // STAGE 1 (current):
  const response = await fetch("/api/rooms");
  return await response.json();

}

async function getRoomById(id) {
  // STAGE 1 (current):
  const response = await fetch(`/api/rooms/${id}`);
  return await response.json();

}

// ---------- Bookings ----------

async function getBookings() {

  const response = await fetch("/api/bookings");
  return await response.json();

}

async function createBooking(bookingData) {
  // bookingData: { roomId, clubName, date, startTime, endTime, purpose }
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
  return await response.json();
}
