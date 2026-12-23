/** Lightweight GA4 key events (no PII). */

export function getToolSlugFromPath(
  pathname = window.location.pathname
): string {
  const trimmed = pathname.replace(/\/$/, '') || '/';
  const parts = trimmed.split('/').filter(Boolean);
  if (parts.length === 0) return 'home';
  const langLike = /^[a-z]{2}(-[a-z]{2})?$/i;
  const slugPart =
    parts.length >= 2 && langLike.test(parts[0]!)
      ? parts[1]!
      : parts[parts.length - 1]!;
  return slugPart.replace(/\.html$/i, '');
}

function emit(eventName: 'tool_used' | 'file_downloaded'): void {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, { tool_name: getToolSlugFromPath() });
}

export function trackToolUsed(): void {
  emit('tool_used');
}

export function trackFileDownloaded(): void {
  emit('file_downloaded');
}

let toolTrackingBound = false;

/** One delegated listener for standard tool "Process" buttons. */
export function initGa4ToolTracking(): void {
  if (toolTrackingBound || typeof document === 'undefined') return;
  toolTrackingBound = true;
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest('#process-btn');
      if (!(btn instanceof HTMLButtonElement) || btn.disabled) return;
      trackToolUsed();
    },
    true
  );
}
