import {useState, type MouseEvent} from 'react';
import {ArrowRight, Bot, Calculator, ExternalLink, Globe, ListChecks, Send} from 'lucide-react';
import developerCrimeaPhoto from '../assets/images/male_developer_crimea_1795595394890.jpg';
import developerCrimeaWebp from '../assets/images/male_developer_crimea_opt.webp';
import {
  getSafeHttpsUrl,
  MAX_PROFILE_URL,
  TELEGRAM_USERNAME,
} from '../config/leadConfig';
import type {ServiceCategoryId} from '../data/studioData';
import {
  buildFormattedBrief,
  buildTelegramDirectHref,
  copyTextToClipboard,
  type BriefDraft,
  type CalculatorState,
} from '../utils/briefFormatter';
import type {CopyMode} from '../utils/copyMode';
import {trackMaxClick, trackTelegramClick} from '../utils/metrica';
import {PalmShadows} from './PalmShadows';

interface HeroSectionProps {
  copyMode: CopyMode;
  calcState: CalculatorState;
  briefDraft: BriefDraft;
  onRequestPrototype: () => void;
  onJumpToCalculator: () => void;
  onQuickSelectDirection: (category: ServiceCategoryId, presetServiceId: string) => void;
}

const HERO_METRICS = [
  {value: 'от 6 000 ₽', label: 'Сайты, квизы и чат-боты'},
  {value: '1–3 дня', label: 'Запуск под ключ онлайн'},
  {value: '0 ₽', label: 'Прототип первого экрана за 24 ч'},
  {value: 'Без VPN', label: 'Быстро в РФ и Крыму'},
];

const QUICK_DIRECTIONS: {
  id: string;
  label: string;
  category: ServiceCategoryId;
  serviceId: string;
  icon: 'globe' | 'quiz' | 'bot';
  matchIds: string[];
}[] = [
  {
    id: 'sites',
    label: 'Сайты и лендинги',
    category: 'sites',
    serviceId: 'srv-landing',
    icon: 'globe',
    matchIds: ['srv-landing', 'srv-visitka', 'srv-onepage', 'srv-turnkey', 'srv-corporate', 'srv-shop'],
  },
  {
    id: 'quiz',
    label: 'Квиз-сайты',
    category: 'sites',
    serviceId: 'srv-quiz',
    icon: 'quiz',
    matchIds: ['srv-quiz'],
  },
  {
    id: 'bots',
    label: 'Чат-боты: Telegram, MAX, Авито',
    category: 'bots',
    serviceId: 'srv-tgbot',
    icon: 'bot',
    matchIds: ['srv-tgbot', 'srv-maxbot', 'srv-avitobot'],
  },
];

export function HeroSection({
  copyMode,
  calcState,
  briefDraft,
  onRequestPrototype,
  onJumpToCalculator,
  onQuickSelectDirection,
}: HeroSectionProps) {
  const [maxCopied, setMaxCopied] = useState(false);

  const heroBriefText = buildFormattedBrief({
    name: briefDraft.name,
    contact: briefDraft.contact,
    city: briefDraft.city,
    comment: briefDraft.comment,
    calcState,
  });

  const telegramDirectHref = buildTelegramDirectHref(TELEGRAM_USERNAME, heroBriefText);
  const safeMaxHref =
    getSafeHttpsUrl(MAX_PROFILE_URL) ??
    'https://max.ru/u/f9LHodD0cOI0Lot98NYptOQhSk7YF0raqppODtBQRVk-kXF2B4txMgE0xl0';

  const handleHeroTelegramClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackTelegramClick(event);
  };

  const handleHeroMaxClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackMaxClick(event);
    void copyTextToClipboard(heroBriefText).then((ok) => {
      if (ok) {
        setMaxCopied(true);
        window.setTimeout(() => setMaxCopied(false), 3200);
      }
    });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-transparent pt-7 pb-12 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-20 border-b border-[#E2E8F0]"
    >
      <PalmShadows variant="hero" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Location/Price Pill, H1, Clear Subheadline, CTAs, Direct Telegram/MAX + Quick Chips */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-xs sm:text-sm font-medium text-[#0F172A] max-w-full leading-snug">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#0EA5E9] opacity-65 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0EA5E9]" />
                </span>
                <span>Онлайн по всей РФ и Крыму · без VPN · от 6 000 ₽</span>
              </div>

              <h1 className="font-heading text-[1.75rem] sm:text-[2.6rem] lg:text-[2.95rem] font-extrabold text-[#0F172A] leading-[1.12] sm:leading-[1.08] tracking-[-0.03em] text-balance">
                Создание сайтов, лендингов и чат-ботов по всей России и Крыму{' '}
                <span className="text-[#2563EB]">от 6 000 ₽ за 1–3 дня</span>
              </h1>

              <p className="text-[0.95rem] sm:text-base lg:text-[1.05rem] leading-relaxed text-[#475569] max-w-xl">
                {copyMode === 'human'
                  ? 'Делаем сайты, опросники и автоответчики в Telegram, MAX и на Авито на базе собственных готовых наработок — без ежемесячной платы за конструкторы и VPN. За счёт отлаженной сборки показываем первый экран за 24 часа (0 ₽) и запускаем проект за 1–3 дня.'
                  : 'Собираем сайты, квизы и чат-боты для Telegram, MAX и Авито на чистом коде из собственных проверенных модулей — без абонплаты за конструкторы и VPN. Готовая архитектура позволяет показать бесплатный прототип первого экрана за 24 часа (0 ₽) и запустить проект за 1–3 дня.'}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onRequestPrototype}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 sm:px-7 py-3 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer shadow-[0_12px_26px_-10px_rgba(37,99,235,0.45)]"
              >
                <span>Получить прототип за 0 ₽</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToCalculator}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-6 sm:px-7 py-3 text-sm sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calculator className="w-4 h-4 shrink-0 text-[#475569]" aria-hidden="true" />
                <span>Рассчитать смету со скидкой</span>
              </button>
            </div>

            {/* Direct Messenger Buttons Above the Fold (auto-substituted brief + real-click-only Metrica goals) */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium text-[#475569]">Сразу написать:</span>
              <a
                href={telegramDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleHeroTelegramClick}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#EFF6FF] hover:bg-[#2563EB] border border-[#2563EB]/30 hover:border-[#2563EB] text-[#2563EB] hover:text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Telegram</span>
              </a>

              <a
                href={safeMaxHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleHeroMaxClick}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span
                  className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#0EA5E9]/20 border border-[#0EA5E9]/40 text-[10px] font-bold tracking-wider text-[#38BDF8] leading-none shrink-0"
                  aria-hidden="true"
                >
                  MAX
                </span>
                <span>{maxCopied ? 'Бриф скопирован' : 'Написать в MAX'}</span>
                <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Quick RSYA direction switcher -> immediately selects direction, saves to localStorage, and scrolls to calculator */}
            <div className="space-y-2 pt-0.5">
              <p className="text-xs text-[#475569] font-medium">
                Быстрый выбор — сразу подставит направление в калькулятор:
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {QUICK_DIRECTIONS.map((dir) => {
                  const isActive = dir.matchIds.includes(calcState.primaryServiceId);
                  return (
                    <button
                      key={dir.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onQuickSelectDirection(dir.category, dir.serviceId)}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB] shadow-xs'
                          : 'bg-white border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] hover:text-[#2563EB]'
                      }`}
                    >
                      {dir.icon === 'globe' && (
                        <Globe className="w-3.5 h-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      )}
                      {dir.icon === 'quiz' && (
                        <ListChecks className="w-3.5 h-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      )}
                      {dir.icon === 'bot' && (
                        <Bot className="w-3.5 h-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      )}
                      <span>{dir.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Developer Photo Card */}
          <div className="lg:col-span-6">
            <figure className="bg-white rounded-2xl p-2 border border-[#E2E8F0] shadow-sm">
              <div className="relative overflow-hidden rounded-xl bg-[#F1F5F9]">
                <picture>
                  <source srcSet={developerCrimeaWebp} type="image/webp" />
                  <img
                    src={developerCrimeaPhoto}
                    alt="Веб-разработчик студии M_WEB за работой — онлайн по всей России, родной регион Крым"
                    width={1080}
                    height={806}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                </picture>
                <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/70 text-xs font-semibold text-[#0F172A] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#0EA5E9] shrink-0" aria-hidden="true" />
                  <span className="truncate">M_WEB · Онлайн по РФ · родной регион Крым</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* 2x2 on Mobile / 4-Column Desktop Metrics Bar */}
        <div className="mt-8 sm:mt-12 bg-[#E2E8F0] border border-[#E2E8F0] rounded-2xl grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden shadow-sm">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.value}
              className="bg-white p-3.5 sm:p-5 flex flex-col justify-between gap-1"
            >
              <div className="font-heading text-base sm:text-xl lg:text-2xl font-extrabold text-[#0F172A] tabular-nums tracking-[-0.02em] leading-tight">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm font-normal text-[#475569] leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
