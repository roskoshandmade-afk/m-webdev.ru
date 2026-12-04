/**
 * Yandex.Metrika goal tracking helper for M_WEB (counter ID: 114694435).
 * Goals (tg_click, max_click) fire strictly on trusted real user clicks on messenger buttons.
 */

type TrustedClickLike = {
  isTrusted?: boolean;
  nativeEvent?: {isTrusted?: boolean};
};

function isRealUserClick(event?: TrustedClickLike): boolean {
  if (!event) return true;
  if (typeof event.nativeEvent?.isTrusted === 'boolean') {
    return event.nativeEvent.isTrusted;
  }
  if (typeof event.isTrusted === 'boolean') {
    return event.isTrusted;
  }
  return true;
}

export function trackTelegramClick(event?: TrustedClickLike): void {
  if (typeof window === 'undefined' || !isRealUserClick(event)) return;
  try {
    (window as any).ym?.(114694435, 'reachGoal', 'tg_click');
  } catch {
    // Ignore tracking errors
  }
}

export function trackMaxClick(event?: TrustedClickLike): void {
  if (typeof window === 'undefined' || !isRealUserClick(event)) return;
  try {
    (window as any).ym?.(114694435, 'reachGoal', 'max_click');
  } catch {
    // Ignore tracking errors
  }
}
