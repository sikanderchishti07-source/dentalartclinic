const SLOTS = [
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const OPEN_MINUTES = 11 * 60; // 11:00 AM
const CLOSE_MINUTES = 21 * 60; // 9:00 PM

const toMinutes = (slot: string) => {
  const [time, meridiem] = slot.split(" ");
  const [h, m] = time.split(":").map(Number);
  return ((h % 12) + (meridiem === "PM" ? 12 : 0)) * 60 + m;
};

/** Clinic hours: Monday–Saturday, 11:00 AM – 9:00 PM. */
export function getClinicStatus(now = new Date()): { open: boolean; label: string } {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = day >= 1 && day <= 6 && mins >= OPEN_MINUTES && mins < CLOSE_MINUTES;

  if (open) return { open: true, label: "Open now · closes 9:00 PM" };
  if (day >= 1 && day <= 6 && mins < OPEN_MINUTES)
    return { open: false, label: "Closed · opens 11:00 AM today" };

  const next = day === 6 || day === 0 ? 1 : day + 1;
  const when = next === day + 1 ? "tomorrow" : DAY_NAMES[next].toLowerCase();
  return { open: false, label: `Closed · opens ${when} 11:00 AM` };
}

export function getNextSlotLabel(now = new Date()): string {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();

  if (day >= 1 && day <= 6) {
    const slot = SLOTS.find((s) => toMinutes(s) > mins);
    if (slot) return `Today · ${slot}`;
  }

  const next = day === 6 || day === 0 ? 1 : day + 1;
  const when = next === day + 1 ? "Tomorrow" : DAY_NAMES[next];
  return `${when} · 11:00 AM`;
}
