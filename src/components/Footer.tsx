import {useEffect, useRef, useState, type FormEvent, type MouseEvent} from 'react';
import {Lock, X} from 'lucide-react';
import {
  getSafeHttpsUrl,
  MAX_PROFILE_URL,
  TELEGRAM_USERNAME,
} from '../config/leadConfig';
import {
  buildFormattedBrief,
  buildTelegramDirectHref,
  copyTextToClipboard,
  type BriefDraft,
  type CalculatorState,
} from '../utils/briefFormatter';
import {trackMaxClick, trackTelegramClick} from '../utils/metrica';
import {MWebLogo} from './MWebLogo';

interface FooterProps {
  calcState: CalculatorState;
  briefDraft: BriefDraft;
  onOpenPrivacy: () => void;
  onUnlockDevMode: () => void;
}

const DEV_PIN_CODE =
  (typeof import.meta.env?.VITE_DEV_PIN === 'string' && import.meta.env.VITE_DEV_PIN.trim()) ||
  '2026';

export function Footer({calcState, briefDraft, onOpenPrivacy, onUnlockDevMode}: FooterProps) {
  const safeMaxHref =
    getSafeHttpsUrl(MAX_PROFILE_URL) ??
    'https://max.ru/u/f9LHodD0cOI0Lot98NYptOQhSk7YF0raqppODtBQRVk-kXF2B4txMgE0xl0';

  const footerBriefText = buildFormattedBrief({
    name: briefDraft.name,
    contact: briefDraft.contact,
    city: briefDraft.city,
    comment: briefDraft.comment,
    calcState,
  });
  const telegramDirectHref = buildTelegramDirectHref(TELEGRAM_USERNAME, footerBriefText);

  const clickTimesRef = useRef<number[]>([]);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinValue, setPinValue] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && pinModalOpen) {
        setPinModalOpen(false);
        setPinValue('');
        setPinError(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pinModalOpen]);

  const handleLogoClick = () => {
    const now = Date.now();
    const recent = clickTimesRef.current.filter((ts) => now - ts < 2600);
    recent.push(now);
    clickTimesRef.current = recent;

    if (recent.length >= 5) {
      clickTimesRef.current = [];
      setPinValue('');
      setPinError(null);
      setPinModalOpen(true);
    }
  };

  const handlePinSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pinValue.trim() === DEV_PIN_CODE) {
      setPinModalOpen(false);
      setPinValue('');
      setPinError(null);
      onUnlockDevMode();
    } else {
      setPinError('Неверный пин-код');
    }
  };

  const handleFooterMaxClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackMaxClick(event);
    void copyTextToClipboard(footerBriefText);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-12 sm:py-14">
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
          <button
            type="button"
            onClick={handleLogoClick}
            aria-label="M_WEB"
            className="inline-flex items-center self-start transition-opacity duration-150 hover:opacity-85 shrink-0 bg-transparent border-none p-0 cursor-pointer"
          >
            <MWebLogo />
          </button>

          <div className="space-y-1.5">
            <p className="text-sm font-bold text-[#0F172A] font-heading">
              M_WEB — Сайты, веб-приложения и чат-боты под ключ · Онлайн по всей РФ и Крыму
            </p>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md leading-relaxed">
              Работаем дистанционно без конструкторов и VPN ·{' '}
              <a
                href={telegramDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => trackTelegramClick(e)}
                className="font-medium text-[#0F172A] hover:text-[#2563EB] underline-offset-4 hover:underline transition-colors"
              >
                Telegram
              </a>{' '}
              и{' '}
              <a
                href={safeMaxHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleFooterMaxClick}
                className="font-medium text-[#0F172A] hover:text-[#2563EB] underline-offset-4 hover:underline transition-colors"
              >
                MAX
              </a>
            </p>
          </div>
        </div>

        <nav
          aria-label="Навигация в подвале"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#475569]"
        >
          <a
            href="#services"
            className="hover:text-[#0F172A] underline-offset-4 hover:underline decoration-[#2563EB] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Услуги
          </a>
          <a
            href="#bots"
            className="hover:text-[#0F172A] underline-offset-4 hover:underline decoration-[#2563EB] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Чат-боты
          </a>
          <a
            href="#calculator"
            className="hover:text-[#0F172A] underline-offset-4 hover:underline decoration-[#2563EB] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Калькулятор
          </a>
          <a
            href="#cases"
            className="hover:text-[#0F172A] underline-offset-4 hover:underline decoration-[#2563EB] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Кейсы
          </a>
          <a
            href="#faq"
            className="hover:text-[#0F172A] underline-offset-4 hover:underline decoration-[#2563EB] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-[#0F172A] underline-offset-4 hover:underline decoration-[#2563EB] decoration-2 transition-colors whitespace-nowrap shrink-0 bg-transparent border-none cursor-pointer text-sm font-medium text-[#475569]"
          >
            Политика конфиденциальности
          </button>
        </nav>
      </div>

      {/* Hidden PIN Modal triggered strictly by 5 rapid clicks on footer M_WEB logo */}
      {pinModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Вход в режим КП и договоров"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-sm"
        >
          <div className="w-full max-w-xs bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#0F172A]">
                <Lock className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <h3 className="text-sm font-bold font-heading">Режим КП / Договоров</h3>
              </div>
              <button
                type="button"
                onClick={() => setPinModalOpen(false)}
                aria-label="Закрыть"
                className="w-7 h-7 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <label htmlFor="dev-pin-input" className="block text-xs font-semibold text-[#475569]">
                  Введите пин-код доступа
                </label>
                <input
                  id="dev-pin-input"
                  type="password"
                  inputMode="numeric"
                  autoFocus
                  value={pinValue}
                  onChange={(e) => {
                    setPinValue(e.target.value);
                    if (pinError) setPinError(null);
                  }}
                  placeholder="••••"
                  className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] tracking-widest focus:bg-white focus:border-[#2563EB]"
                />
              </div>

              {pinError && <p className="text-xs font-medium text-red-600">{pinError}</p>}

              <button
                type="submit"
                className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Открыть
              </button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
