export const bookingFlow = ["Browse events", "Choose a seat", "Confirm booking", "Booking confirmed"];

export const concurrencySteps = [
  "Begin a database transaction.",
  "Lock the selected seat row and check availability.",
  "Create the booking while holding the lock.",
  "Commit, or roll back if the seat is already booked.",
];

export const bookingExample = [
  ["Lock the selected seat", "BEGIN;\n\nSELECT id\nFROM seats\nWHERE id = $1\nFOR UPDATE;"],
  ["Check and write in the same transaction", "-- After acquiring the seat lock:\nSELECT 1 FROM bookings WHERE seat_id = $1;\n\n-- If no booking exists, insert and commit.\n-- Otherwise, roll back and report a conflict.\nINSERT INTO bookings (seat_id, user_id)\nVALUES ($1, $2);\nCOMMIT;"],
] as const;
