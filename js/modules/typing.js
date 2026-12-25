/**
 * Smooth Role Typing Animation
 */
export function initTyping(elementId, words) {
  const target = document.getElementById(elementId);
  if (!target || !Array.isArray(words) || words.length === 0) return;

  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function tick() {
    const current = words[wordIdx];
    target.textContent = current.slice(0, charIdx);

    if (!isDeleting && charIdx === current.length) {
      isDeleting = true;
      setTimeout(tick, 1700);
      return;
    }

    if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      setTimeout(tick, 420);
      return;
    }

    charIdx += isDeleting ? -1 : 1;
    setTimeout(tick, isDeleting ? 42 : 82);
  }

  tick();
}
