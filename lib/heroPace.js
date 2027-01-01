// How much the home page's hero may move on this device. Everyone gets the same
// pictures and the same four slides; what changes is how much is redrawn.
//   0  everything moves
//   1  the engine stands still (its turning pictures are never downloaded), and
//      the ring of cards and the background are redrawn less often
//   2  the ring and the background stand still too; only the slides change
// A device that says it is small, or is saving data, starts at 1. Every device
// is watched, and goes one step down whenever it cannot keep up.

export const pace = { level: 0 };

const listeners = new Set();
const setLevel = (n) => { pace.level = n; listeners.forEach((f) => f(n)); };
// Calls f now and at every change. Returns the way to stop.
export function onPace(f) {
  listeners.add(f);
  if (pace.level) f(pace.level);
  return () => { listeners.delete(f); };
}

let checked = false;
export function checkDevice() {
  if (checked) return pace.level;
  checked = true;
  const net = navigator.connection;
  if (net?.saveData || /2g|3g/.test(net?.effectiveType || "") || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2) setLevel(1);
  return pace.level;
}

// Called with the time since the last screen refresh. Gaps over a third of a
// second are a hidden tab or a page still loading, not a slow device, and a
// steady 33 ms is a phone in low power mode, which is not struggling either.
const WARM = 15, WATCH = 45, SLOW_MS = 38;
let seen = 0, sum = 0;
export function watchFrame(ms) {
  if (pace.level > 1 || ms > 333) return;
  seen += 1;
  if (seen <= WARM) return;
  sum += ms;
  if (seen < WARM + WATCH) return;
  if (sum / WATCH > SLOW_MS) setLevel(pace.level + 1);
  seen = 0; sum = 0;
}
