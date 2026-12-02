// Who is at the till and which order is open. Fixed for now: a later series
// reads them from the signed-in user and the device.
export const SESSION = {
  staff: "Mia",
  order: 3,
  txn: 42,
  shiftOpen: true,
};

// The mockup's admin PIN. A real till checks the PIN on the server: a PIN that
// ships in the browser's code guards nothing from someone who reads it.
export const ADMIN_PIN = "1234";
