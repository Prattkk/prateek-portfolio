import { useSyncExternalStore } from "react";

// Interface sounds, synthesized in the browser with the Web Audio API.
// No audio files. Nothing plays until the visitor has clicked or pressed a
// key (browsers require that), and the choice to mute is remembered.

const KEY = "pv-muted";
const SCALE = [0, 2, 4, 7, 9]; // pentatonic: any order of notes sounds fine

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;
let unlocked = false;
let lastTick = 0;
let lastHover = 0;
let muted = (() => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
})();
const subscribers = new Set<() => void>();

function audio(): AudioContext | null {
  if (muted || !unlocked) return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.06), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

// A short pitched note with a fast attack and a smooth fade.
function blip(
  freq: number,
  dur: number,
  o: { type?: OscillatorType; gain?: number; at?: number; to?: number } = {}
) {
  const c = audio();
  if (!c || !master) return;
  const t = c.currentTime + (o.at ?? 0);
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(freq, t);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.gain ?? 0.1, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

// A tiny filtered noise burst: the "tap" under a click.
function tap(gain: number, freq: number) {
  const c = audio();
  if (!c || !master || !noise) return;
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = noise;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = freq;
  f.Q.value = 1.2;
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  src.connect(f).connect(g).connect(master);
  src.start(t);
  src.stop(t + 0.05);
}

const note = (i: number, base: number) =>
  base * 2 ** ((SCALE[i % 5] + 12 * (Math.floor(i / 5) % 2)) / 12);

export const sfx = {
  /** Call from a real click or key press; audio cannot start before one. */
  unlock() {
    unlocked = true;
  },
  /** One layer placed during the build intro. The pitch walks up a scale. */
  tick(i: number) {
    const now = performance.now();
    if (now - lastTick < 32) return;
    lastTick = now;
    blip(note(i, 392), 0.09, { type: "triangle", gain: 0.06 });
    tap(0.03, 3200);
  },
  hover() {
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    blip(1320, 0.035, { gain: 0.022 });
  },
  click() {
    blip(260, 0.07, { type: "triangle", gain: 0.09, to: 140 });
    tap(0.06, 1800);
  },
  open() {
    blip(523, 0.08, { gain: 0.07 });
    blip(784, 0.13, { gain: 0.07, at: 0.07 });
  },
  close() {
    blip(784, 0.07, { gain: 0.06 });
    blip(523, 0.12, { gain: 0.06, at: 0.06 });
  },
  /** The build intro finished. */
  done() {
    [523, 659, 784, 1047].forEach((f, i) =>
      blip(f, 0.22, { type: "triangle", gain: 0.06, at: i * 0.08 })
    );
  },
  toggleMuted() {
    muted = !muted;
    try {
      localStorage.setItem(KEY, muted ? "1" : "0");
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
    if (!muted) blip(784, 0.1, { gain: 0.07 });
    subscribers.forEach((fn) => fn());
  },
};

export function useMuted(): boolean {
  return useSyncExternalStore(
    (fn) => {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
    () => muted
  );
}
