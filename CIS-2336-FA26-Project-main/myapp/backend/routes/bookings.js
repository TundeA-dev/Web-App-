// Stage 2: Bookings API
//
// Endpoints to implement in this file:
//   GET    /api/bookings       -> return the full list of bookings
//   POST   /api/bookings       -> create a new booking, save it to bookings.json
//   DELETE /api/bookings/:id   -> remove a booking by id
//
// A booking object looks like this:
// {
//   "id": "b1",              // generate with Date.now().toString()
//   "roomId": "r1",
//   "clubName": "Chess Club",
//   "date": "2026-10-01",
//   "startTime": "14:00",
//   "endTime": "15:00",
//   "purpose": "Weekly meeting"
// }

const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

// GET /api/bookings
router.get("/", (req, res) => {
  // TODO (Stage 2):
  // req.read
    const bookings = readData("bookings.json");
    res.json(bookings);



});

// POST /api/bookings
router.post("/", (req, res) => {

  const {
    roomId,
    clubName,
    date,
    startTime,
    endTime,
    purpose
  } = req.body

  const bookings = readData("bookings.json");
  const newBooking = {
    id: Date.now().toString(),
    roomId, clubName, date, startTime, endTime, purpose,
  };

   if (!roomId || !clubName || !date || !startTime || !endTime) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  res.status(201).json(newBooking);
  

});

// DELETE /api/bookings/:id
router.delete("/:id", (req, res) => {
  // TODO (Stage 2):

  const bookings = readData("bookings.json");

const filtered = bookings.filter((b) => b.id !== req.params.id);

  if (filtered.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  writeData("bookings.json", filtered);
  res.status(200).json({ message: "Booking canceled" });
});



module.exports = router;
