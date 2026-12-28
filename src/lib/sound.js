import { load, save } from "./storage";

let enabled = load("sound", true);
let audio = null;

export const isSoundOn = () => enabled;
export function setSoundOn(on) {
  enabled = on;
  save("sound", on);
}

function beep(from, to, seconds, type = "square", delay = 0) {
  if (!enabled) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio ??= new Ctx();
  if (audio.state === "suspended") audio.resume();
  const t = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + seconds);
  gain.gain.setValueAtTime(0.05, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + seconds);
}

export const sfx = {
  coin: () => { beep(988, 988, 0.08); beep(1319, 1319, 0.3, "square", 0.08); },
  blip: () => beep(440, 520, 0.05),
  eat: () => beep(420, 880, 0.09),
  shoot: () => beep(900, 220, 0.12),
  hit: () => beep(260, 70, 0.14, "sawtooth"),
  clear: () => [523, 659, 784].forEach((f, i) => beep(f, f, 0.1, "square", i * 0.07)),
  lose: () => beep(320, 50, 0.5, "sawtooth"),
};

// Used by the cabinets that play themselves in the hall.
export const silent = Object.fromEntries(Object.keys(sfx).map((k) => [k, () => {}]));
