const selfHarmPatterns = [
  "suicide",
  "kill myself",
  "end my life",
  "hurt myself",
  "harm myself",
  "hurt my baby",
  "harm my baby",
  "not safe",
  "unsafe",
];

export function detectHarmLanguage(text: string): boolean {
  const lower = text.toLowerCase();
  return selfHarmPatterns.some((pattern) => lower.includes(pattern));
}

export function safetyCopy() {
  return {
    title: "You deserve immediate support",
    body: "If you or your baby may be unsafe, contact emergency services or move near another trusted adult now. Hera cannot provide emergency response.",
  };
}
