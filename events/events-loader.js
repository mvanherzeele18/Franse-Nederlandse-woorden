import { halloweenConfig } from "./halloween2026.js";

const HALLOWEEN_START = new Date("2027-09-24T00:00:00");
const HALLOWEEN_END = new Date("2027-11-07T23:59:59");

export async function loadActiveEvents(user = null) {
  const activeEvents = [];
  const now = new Date();

  if (now >= HALLOWEEN_START && now <= HALLOWEEN_END) {
    activeEvents.push(halloweenConfig);
  }

  return activeEvents;
}
