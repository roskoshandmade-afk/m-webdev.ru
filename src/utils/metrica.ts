/**
 * Yandex.Metrika goal tracking helper for M_WEB (counter ID: 114694435)
 */
let calcActiveFired = false;
const sessionStartTime = typeof window !== 'undefined' ? Date.now() : 0;
let userInteractedCalc = false;

export function trackTelegramClick(): void {
  if (typeof window !== 'undefined' && typeof (window as any).ym === 'function') {
    try {
      (window as any).ym(114694435, 'reachGoal', 'tg_click');
    } catch {
      // Ignore tracking errors
    }
  }
}

export function trackMaxClick(): void {
  if (typeof window !== 'undefined' && typeof (window as any).ym === 'function') {
    try {
      (window as any).ym(114694435, 'reachGoal', 'max_click');
    } catch {
      // Ignore tracking errors
    }
  }
}

export function checkAndTriggerCalcActive(): void {
  if (calcActiveFired || !userInteractedCalc) return;
  if (typeof window !== 'undefined') {
    const elapsed = (Date.now() - sessionStartTime) / 1000;
    if (elapsed >= 25) {
      if (typeof (window as any).ym === 'function') {
        try {
          (window as any).ym(114694435, 'reachGoal', 'calc_active');
          calcActiveFired = true;
        } catch {
          // Ignore tracking errors
        }
      }
    }
  }
}

export function trackCalcInteraction(): void {
  userInteractedCalc = true;
  checkAndTriggerCalcActive();
}

if (typeof window !== 'undefined') {
  window.setTimeout(() => {
    checkAndTriggerCalcActive();
  }, 25500);
}
