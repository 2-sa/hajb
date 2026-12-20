// Runs in the page's MAIN world so X's clipboard writes can be cleaned in place.
(() => {
  const URL_PATTERN = /https?:\/\/[^\s<>"']+/gi;
  const TRAILING_PUNCTUATION = /[.,;:!?)\]]+$/;
  const FAST_HOST_HINT = /(?:x|twitter)\.com/i;
  const SUPPORTED_HOST = /^(?:www\.|mobile\.|pro\.)?(?:x\.com|twitter\.com)$/i;
  const SUPPORTED_POST_PATH = /^\/(?:[A-Za-z0-9_]+\/status|i\/web\/status)\/\d+(?:\/|$)/i;
  const TRACKING_PARAMS = new Set(['a', 's', 't', 'ref_src', 'ref_url']);
  const UTM_PARAM = /^utm_/i;
  const TEXT_INPUT_TAGS = /^(TEXTAREA|INPUT)$/;

  const cleanText = (text) => {
    if (typeof text !== 'string' || !text.includes('?') || !FAST_HOST_HINT.test(text)) return text;
    return text.replace(URL_PATTERN, (match) => {
      const suffixMatch = TRAILING_PUNCTUATION.exec(match);
      const suffix = suffixMatch ? suffixMatch[0] : '';
      const candidate = suffix ? match.slice(0, -suffix.length) : match;
      if (!candidate.includes('?') || !FAST_HOST_HINT.test(candidate)) return match;
      try {
        const url = new URL(candidate);
        if (!SUPPORTED_HOST.test(url.hostname) || !SUPPORTED_POST_PATH.test(url.pathname)) return match;
        let toDelete = null;
        for (const key of url.searchParams.keys()) {
          if (TRACKING_PARAMS.has(key.toLowerCase()) || UTM_PARAM.test(key)) {
            if (!toDelete) toDelete = [];
            toDelete.push(key);
          }
        }
        if (!toDelete) return match;
        for (const key of toDelete) url.searchParams.delete(key);
        return `${url.href}${suffix}`;
      } catch {
        return match;
      }
    });
  };

  const getSelectedInputText = (target) => {
    if (!target || !TEXT_INPUT_TAGS.test(target.tagName) || typeof target.value !== 'string') return null;
    try {
      const start = target.selectionStart;
      const end = target.selectionEnd;
      if (typeof start !== 'number' || typeof end !== 'number') return null;
      return target.value.slice(start, end);
    } catch {
      return null;
    }
  };

  const clipboard = navigator.clipboard;
  if (clipboard?.writeText) {
    const originalWriteText = clipboard.writeText;
    try {
      clipboard.writeText = function (text) {
        return Reflect.apply(originalWriteText, this, [cleanText(text)]);
      };
    } catch {
      // Clipboard API may be non-writable in hardened environments; fall through to copy listener.
    }
  }

  // Also cover X versions that copy via a temporary textarea and execCommand.
  document.addEventListener('copy', (event) => {
    if (!event.clipboardData) return;
    const text = event.clipboardData.getData('text/plain') ||
      getSelectedInputText(document.activeElement) ||
      globalThis.getSelection()?.toString();
    const cleaned = cleanText(text);
    if (cleaned === text) return;
    event.clipboardData.setData('text/plain', cleaned);
    event.preventDefault();
  });
})();
