/**
 * Reading aloud with the phone's own voice (Web Speech API). Recorded audio by
 * the team can replace this later; the screens only call these functions.
 */

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  return (
    english.find((v) => v.lang === 'en-IN') ??
    english.find((v) => /female|zira|samantha|google uk english female/i.test(v.name)) ??
    english[0]
  );
}

/**
 * Speak one piece of text; calls onEnd once when it finishes or is cancelled.
 * Some browsers never fire "end", so a timer based on the length moves on anyway.
 */
export function speak(text: string, onEnd?: () => void, opts: { slow?: boolean } = {}): void {
  if (!canSpeak()) {
    onEnd?.();
    return;
  }
  let ended = false;
  const words = text.split(/\s+/).length;
  const finish = () => {
    if (ended) return;
    ended = true;
    window.clearTimeout(timer);
    onEnd?.();
  };
  const timer = window.setTimeout(finish, words * (opts.slow ? 520 : 430) + 1500);
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice();
  if (voice) u.voice = voice;
  u.rate = opts.slow ? 0.82 : 0.95;
  u.pitch = 1.1;
  u.onend = finish;
  u.onerror = finish;
  window.speechSynthesis.speak(u);
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}

/** Split a page into sentences, so the one being read can be highlighted. */
export function sentences(text: string): string[] {
  return text.match(/[^.!?…]+[.!?…]+[”"]?\s*|[^.!?…]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
}
