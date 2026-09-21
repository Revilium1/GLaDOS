let lastText = "";

function pickVoice(wheatley: boolean): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !window.speechSynthesis) return undefined;
  const voices = window.speechSynthesis.getVoices();
  if (wheatley) {
    return (
      voices.find((v) => /daniel|david|google uk english male|fred/i.test(v.name)) ||
      voices.find((v) => /en(-|_)?gb/i.test(v.lang) && /male/i.test(v.name)) ||
      voices.find((v) => /en/i.test(v.lang))
    );
  }
  return (
    voices.find((v) => /samantha|victoria|karen|moira|google uk english female|zira|female/i.test(v.name)) ||
    voices.find((v) => /en(-|_)?gb/i.test(v.lang)) ||
    voices.find((v) => /en/i.test(v.lang))
  );
}

export function speakLine(text: string, wheatley: boolean, enabled: boolean) {
  if (!enabled || typeof window === "undefined" || !window.speechSynthesis) return;
  if (text === lastText) {
    // Allow repeats after a beat.
  }
  lastText = text;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(wheatley);
  if (voice) utter.voice = voice;
  utter.lang = voice?.lang || "en-GB";
  if (wheatley) {
    utter.pitch = 1.35;
    utter.rate = 1.12;
  } else {
    utter.pitch = 0.72;
    utter.rate = 0.86;
  }
  utter.volume = 0.9;
  window.speechSynthesis.speak(utter);
}

export function silence() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
}

export function primeVoices() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.getVoices();
}
