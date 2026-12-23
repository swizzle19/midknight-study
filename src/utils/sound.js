const SOUND_KEY = "ms-sound-enabled";

const SOUND_FILES = {
  move: "/sounds/move.wav",
  capture: "/sounds/capture.wav",
  check: "/sounds/check.wav",
  castle: "/sounds/castle.wav",
  error: "/sounds/illegal.wav",
  success: "/sounds/success.wav",
};

let audioCtx = null;

export function isSoundEnabled() {
  const saved = localStorage.getItem(SOUND_KEY);
  return saved === null ? true : saved === "true";
}

export function setSoundEnabled(enabled) {
  localStorage.setItem(SOUND_KEY, String(enabled));
  window.dispatchEvent(new CustomEvent("ms-sound-change", { detail: enabled }));
}

function playFallbackTone(type) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    const freqMap = {
      move: 240,
      capture: 170,
      check: 520,
      castle: 290,
      error: 140,
      success: 620,
    };

    osc.type = type === "error" ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(freqMap[type] || 240, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    osc.start(now);
    osc.stop(now + 0.09);
  } catch {
    // Ignore autoplay restrictions
  }
}

export function playChessSound(type = "move") {
  if (!isSoundEnabled()) return;
  const src = SOUND_FILES[type] || SOUND_FILES.move;
  const audio = new Audio(src);
  audio.volume = 0.65;
  audio.play().catch(() => {
    playFallbackTone(type);
  });
}

export function getMoveSoundType(san = "") {
  if (san.includes("+") || san.includes("#")) return "check";
  if (san.includes("x")) return "capture";
  if (san.startsWith("O-O")) return "castle";
  return "move";
}