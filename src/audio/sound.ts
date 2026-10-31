/**
 * Paper sounds synthesised with the Web Audio API: no audio file, no licence.
 * Browsers only allow audio after a user gesture, so nothing plays before the
 * first click, tap or key press.
 */

type SoundName = 'flip' | 'cover' | 'tick';

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let muted = false;

function context() {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    noise = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    // Brown-ish noise: closer to paper than white noise.
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = (last + 0.06 * (Math.random() * 2 - 1)) / 1.06;
      data[i] = last * 3.2;
    }
  }
  return ctx;
}

/** Call from a user gesture handler. */
export function unlockAudio() {
  const c = context();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

export function setMuted(value: boolean) {
  muted = value;
}

function rustle(c: AudioContext, at: number, duration: number, from: number, to: number, gain: number) {
  const src = c.createBufferSource();
  src.buffer = noise;
  const band = c.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.value = 0.9;
  band.frequency.setValueAtTime(from, at);
  band.frequency.exponentialRampToValueAtTime(to, at + duration);
  const env = c.createGain();
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(gain, at + duration * 0.25);
  env.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  src.connect(band).connect(env).connect(c.destination);
  src.start(at, Math.random() * 0.4, duration + 0.05);
}

function thump(c: AudioContext, at: number, gain: number) {
  const osc = c.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(110, at);
  osc.frequency.exponentialRampToValueAtTime(48, at + 0.18);
  const env = c.createGain();
  env.gain.setValueAtTime(gain, at);
  env.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
  osc.connect(env).connect(c.destination);
  osc.start(at);
  osc.stop(at + 0.25);
}

export function play(name: SoundName, intensity = 1) {
  if (muted) return;
  const c = context();
  if (!c || c.state !== 'running') return;
  const t = c.currentTime + 0.01;
  const k = Math.max(0.4, Math.min(1.2, intensity));
  if (name === 'flip') {
    rustle(c, t, 0.32, 3200, 900, 0.16 * k);
    rustle(c, t + 0.22, 0.12, 1800, 700, 0.07 * k);
  } else if (name === 'cover') {
    rustle(c, t, 0.55, 1800, 500, 0.14 * k);
    thump(c, t + 0.5, 0.22 * k);
  } else {
    rustle(c, t, 0.05, 5000, 3000, 0.04);
  }
}
